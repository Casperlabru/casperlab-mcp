import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parsePowerIds } from '../dist/server.js'
import { connect } from './connect.mjs'

test('invalid power configuration fails closed', () => {
  for (const ids of ['0', 'all', '*', '42,', '-1', '1.5', '42,abc', '9007199254740992'])
    assert.throws(() => parsePowerIds(ids))
  assert.deepEqual([...parsePowerIds('42, 43')], [42, 43])
  assert.equal(parsePowerIds().size, 0)
})

test('stdio defaults to read-only tools', async t => {
  const client = await connect('dummy', '', true)
  t.after(() => client.close())
  const { tools } = await client.listTools()
  assert.equal(tools.length, 13)
  assert.ok(tools.every(tool => tool.annotations.readOnlyHint))
  const result = await client.callTool({ name: 'get_balance', arguments: {} })
  assert.deepEqual(result.structuredContent, { balance: '10.00' })
  assert.deepEqual(JSON.parse(result.content[0].text), result.structuredContent)
  const blocked = await client.callTool({ name: 'stop_vps', arguments: { vmId: 42, confirm: true } })
  assert.ok(blocked.isError)
})

test('pagination, input validation, filtered fields and errors', async t => {
  const client = await connect('dummy', '', true)
  t.after(() => client.close())
  const run = (name, args) => client.callTool({ name, arguments: args })
  const first = await run('list_vps', { limit: 1 })
  assert.equal(first.structuredContent.nextOffset, 1)
  assert.equal(first.structuredContent.total, 2)
  assert.ok(!JSON.stringify(first).includes('private'))
  const last = await run('list_vps', { offset: 1 })
  assert.equal(last.structuredContent.items[0].id, 43)
  assert.equal(last.structuredContent.nextOffset, null)
  for (const args of [{ limit: 101 }, { offset: -1 }, { token: 'unexpected' }])
    assert.ok((await run('list_vps', args)).isError)
  for (const serviceId of [98, 99]) {
    const error = await run('get_service', { serviceId })
    assert.ok(error.isError)
    assert.ok(!JSON.stringify(error).includes('private'))
    if (serviceId === 99) assert.match(error.content[0].text, /403/)
  }
  const live = await run('get_vps_live', { vmId: 42 })
  assert.deepEqual(live.structuredContent, { available: false })
  const domain = await run('check_domain', { query: 'пример.рф' })
  assert.equal(domain.structuredContent.results[0].name, 'пример.рф')
})

test('power requires a configured VM ID and explicit confirmation', async t => {
  const client = await connect('dummy', '42', true)
  t.after(() => client.close())
  const { tools } = await client.listTools()
  assert.equal(tools.length, 16)
  for (const action of ['start', 'stop', 'restart']) {
    const name = action + '_vps'
    assert.equal(tools.find(tool => tool.name === name).annotations.destructiveHint, true)
    for (const args of [{ vmId: 42 }, { vmId: 42, confirm: false }, { vmId: 43, confirm: true }]) {
      const result = await client.callTool({ name, arguments: args })
      assert.ok(result.isError)
      if (args.vmId === 43) assert.match(result.content[0].text, /disabled/)
    }
    const result = await client.callTool({ name, arguments: { vmId: 42, confirm: true } })
    assert.equal(result.structuredContent.message, '/api/vms/42/' + action)
  }
})

test('management tools enforce separate allowlists and matching IDs', async t => {
  const client = await connect('dummy', '', true, {
    CASPERLAB_CANCEL_SERVICE_IDS: '7', CASPERLAB_RENEW_SERVICE_IDS: '7',
    CASPERLAB_DELETE_VM_IDS: '42', CASPERLAB_DNS_DOMAIN_IDS: '8',
  })
  t.after(() => client.close())
  const run = (name, args) => client.callTool({ name, arguments: args })
  assert.equal((await run('preview_service_cancel', { serviceId: 7 })).structuredContent.refund, 100)
  assert.equal((await run('list_dns_records', { domainId: 8 })).structuredContent.total, 0)
  const record = { type: 'A', subdomain: '@', content: '192.0.2.1' }
  for (const [name, args, key] of [
    ['cancel_service', { serviceId: 7, confirmId: 7 }, 'serviceId'],
    ['delete_vps', { vmId: 42, confirmId: 42 }, 'vmId'],
    ['set_auto_renew', { serviceId: 7, enabled: false }, 'serviceId'],
    ['create_dns_record', { domainId: 8, record }, 'domainId'],
    ['update_dns_record', { domainId: 8, record, old: record }, 'domainId'],
    ['delete_dns_record', { domainId: 8, record }, 'domainId'],
  ]) {
    assert.ok((await run(name, args)).isError)
    assert.ok((await run(name, { ...args, confirm: true, [key]: 9 })).isError)
    if (args.confirmId) assert.ok((await run(name, { ...args, confirm: true, confirmId: 1 })).isError)
    assert.ok((await run(name, { ...args, confirm: true })).structuredContent)
  }
})

test('catalog tools restrict target, confirmation and output', async t => {
  const client = await connect('dummy', '', true, { CASPERLAB_OPERATIONS: 'create_snapshot:42' })
  t.after(() => client.close())
  const run = (vm_id, confirmation) => client.callTool({ name: 'create_snapshot', arguments: { name: 'demo', vm_id, confirmation } })
  assert.ok((await run(42)).isError)
  assert.ok((await run(43, 'create_snapshot')).isError)
  const result = await run(42, 'create_snapshot')
  assert.ok(JSON.parse(result.content[0].text).accepted)
  assert.doesNotMatch(JSON.stringify(result), /private/)
})

test('all additional tools can be discovered over stdio', async t => {
  const { operations } = await import('@casperlab/sdk')
  const entries = Object.entries(operations).map(([name, spec]) => name + (spec.path.includes('{') ? ':42' : ''))
  const client = await connect('dummy', '', true, { CASPERLAB_OPERATIONS: entries.join(',') })
  t.after(() => client.close())
  const { tools } = await client.listTools()
  assert.equal(tools.length, 13 + entries.length)
  for (const { name, inputSchema } of tools) {
    if (Object.hasOwn(operations, name)) {
      assert.ok(!inputSchema.properties.password)
      assert.ok(!inputSchema.properties.authinfo)
      assert.ok(!inputSchema.properties.extra_access)
      assert.equal(!!inputSchema.properties.confirmation, operations[name].method !== 'GET')
    }
  }
})

test('infrastructure quotes, scoped IDs and destructive guards', async t => {
  const client = await connect('dummy', '', true, { CASPERLAB_OPERATIONS: 'disk_quote:42,check_promo,delete_disk:42' })
  t.after(() => client.close())
  const run = (name, args) => client.callTool({ name, arguments: args })
  assert.ok((await run('disk_quote', { vm_id: 43, size_gb: 20 })).isError)
  assert.equal(JSON.parse((await run('disk_quote', { vm_id: 42, size_gb: 20 })).content[0].text).monthly, 40)
  assert.ok((await run('delete_disk', { vm_id: 42, volume_id: 9, confirmation: 'delete_disk', confirm: false })).isError)
  const promo = await run('check_promo', { product_id: 1, promo_code: 'demo', billing_period: 3, confirmation: 'check_promo' })
  assert.equal(JSON.parse(promo.content[0].text).discount, 10)
})

test('console links and app status omit secrets, VPS passwords come from server', async t => {
  const client = await connect('dummy', '', true, {
    CASPERLAB_OPERATIONS: 'vps_console:42,vps_app:42,reset_vps_password:42',
    CASPERLAB_VPS_PASSWORD: 'test-only-password',
  })
  t.after(() => client.close())
  for (const name of ['vps_console', 'vps_app', 'reset_vps_password']) {
    const args = name === 'vps_app' ? {} : { confirmation: name }
    const result = await client.callTool({ name, arguments: { ...args, vm_id: 42 } })
    assert.ok(!result.isError)
    assert.doesNotMatch(JSON.stringify(result), /private|test-only-password/)
    if (name === 'vps_console') assert.equal(result.content[0].text, 'https://lk.casperlab.ru/console/42')
  }
})

test('hosting tools restrict service IDs and keep files and hook URLs out of chat', async t => {
  const { mkdtemp, readFile, unlink, rmdir } = await import('node:fs/promises')
  const { tmpdir } = await import('node:os')
  const { join } = await import('node:path')
  const dir = await mkdtemp(join(tmpdir(), 'casperlab-'))
  t.after(() => rmdir(dir))
  const client = await connect('dummy', '', true, { CASPERLAB_OPERATIONS: 'get_git:42,download_file:42', CASPERLAB_OUTPUT_DIR: dir })
  t.after(() => client.close())
  const run = (name, args) => client.callTool({ name, arguments: args })
  assert.ok((await run('get_git', {service_id: 43, domain: 'example.org'})).isError)
  const git = await run('get_git', {service_id: 42, domain: 'example.org'})
  assert.equal(JSON.parse(git.content[0].text).git.branch, 'main')
  const data = await run('download_file', {service_id: 42, path: 'web/demo.txt'})
  assert.doesNotMatch(JSON.stringify([git, data]), /private/)
  const path = join(dir, JSON.parse(data.content[0].text).file)
  assert.equal(await readFile(path, 'utf8'), 'private')
  await unlink(path)
})

test('billing and webhook tools enforce confirmation, ID scope and private output', async t => {
  const { mkdtemp, readFile, unlink, rmdir } = await import('node:fs/promises')
  const { tmpdir } = await import('node:os')
  const { join } = await import('node:path')
  const dir = await mkdtemp(join(tmpdir(), 'casperlab-'))
  t.after(() => rmdir(dir))
  const client = await connect('dummy', '', true, { CASPERLAB_OPERATIONS: 'webhook_secret:42,download_invoice:42,pay_invoice:42', CASPERLAB_OUTPUT_DIR: dir })
  t.after(() => client.close())
  const run = (name, args) => client.callTool({ name, arguments: args })
  const pay = {invoice_id: 42, billing_profile_id: 1, payment_method: 'balance'}
  assert.ok((await run('pay_invoice', pay)).isError)
  assert.ok((await run('pay_invoice', {...pay, invoice_id: 9, confirmation: 'pay_invoice'})).isError)
  for (const [name,args] of [['webhook_secret',{webhook_id:42}],['download_invoice',{invoice_id:42}],['pay_invoice',{...pay, confirmation:'pay_invoice'}]]) {
    const data = await run(name,args)
    assert.ok(!data.isError)
    assert.doesNotMatch(JSON.stringify(data), /private/)
    const path = join(dir,JSON.parse(data.content[0].text).file)
    assert.match(await readFile(path,'utf8'), /private/)
    await unlink(path)
  }
})
