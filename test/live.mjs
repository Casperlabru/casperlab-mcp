import { connect } from './connect.mjs'

if (!process.env.CASPERLAB_API_TOKEN) throw new Error('Missing CASPERLAB_API_TOKEN')
const client = await connect(process.env.CASPERLAB_API_TOKEN)
try {
  const { tools } = await client.listTools()
  if (tools.length !== 13 || !tools.every(t => t.annotations.readOnlyHint))
    throw new Error('Expected read-only tools')
  console.log('Read-only tools:', tools.length)
  async function check(name, args = {}) {
    const result = await client.callTool({ name, arguments: args })
    if (result.isError || !result.structuredContent) {
      console.error(name, 'failed', result.content[0]?.text?.match(/HTTP \d+/)?.[0] ?? '')
      process.exitCode = 1
      return
    }
    console.log(name, 'OK')
    return result.structuredContent
  }
  await check('get_account')
  await check('get_balance')
  const services = await check('list_services', { limit: 1 })
  if (services?.items.length) await check('get_service', { serviceId: services.items[0].id })
  const servers = await check('list_vps', { limit: 1 })
  if (servers?.items.length) {
    const vmId = servers.items[0].id
    await check('get_vps', { vmId })
    await check('get_vps_live', { vmId })
  }
  await check('list_domains')
  await check('check_domain', { query: 'example.ru' })
  await check('list_invoices')
  await check('list_transactions')
} finally {
  await client.close()
}
