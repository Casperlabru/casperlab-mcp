#!/usr/bin/env node
import { CasperLab } from '@casperlab/sdk'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { createServer, parsePowerIds } from './server.js'

async function main() {
  const client = new CasperLab()
  const ids = parsePowerIds(process.env.CASPERLAB_POWER_VM_IDS)
  const server = createServer(client, ids, {
    renew: parsePowerIds(process.env.CASPERLAB_RENEW_SERVICE_IDS),
    cancel: parsePowerIds(process.env.CASPERLAB_CANCEL_SERVICE_IDS),
    remove: parsePowerIds(process.env.CASPERLAB_DELETE_VM_IDS),
    dns: parsePowerIds(process.env.CASPERLAB_DNS_DOMAIN_IDS),
  })
  await server.connect(new StdioServerTransport())
}

main().catch(() => {
  console.error('Cannot start CasperLab MCP. Check CASPERLAB_API_TOKEN and configured resource ID lists.')
  process.exitCode = 1
})
