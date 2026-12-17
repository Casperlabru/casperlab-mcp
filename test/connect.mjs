import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import { fileURLToPath } from 'node:url'

export async function connect(token, ids = '', mock = false, permissions = {}) {
  const client = new Client({ name: 'casperlab-check', version: '1.0.0' })
  const args = [fileURLToPath(new URL('../dist/index.js', import.meta.url))]
  if (mock) args.unshift('--import', new URL('./fixture.mjs', import.meta.url).href)
  const transport = new StdioClientTransport({
    command: process.execPath, args,
    env: { CASPERLAB_API_TOKEN: token, CASPERLAB_POWER_VM_IDS: ids, ...permissions },
  })
  await client.connect(transport)
  return client
}
