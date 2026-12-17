# CasperLab MCP Server

[Release 1.0.0](CHANGELOG.md) · [Security](SECURITY.md) · [MIT](LICENSE)

Use an MCP client to inspect virtual servers, services, domain availability and billing through the [CasperLab API](https://lk.casperlab.ru/docs/api). The server runs locally over stdio with Node.js 22+. It opens no listening port.

[Русская версия](README.ru.md) · [Codex configuration](examples/config.toml) · [JSON configuration](examples/mcp.json)

## Connect

1. From the source directory run `npm ci` and `npm run build`. Alternatively, install a release archive with `npm install ./casperlab-mcp-1.0.0.tgz` and use the entry point `node_modules/@casperlab/mcp/dist/index.js`.
2. Create a personal API token with just the scopes you need. Start with `vps:read` for VM inventory. Pass the token to the server through the client's secret settings or the environment variable `CASPERLAB_API_TOKEN`. Do not include it in prompts or committed files.
3. Configure the client to launch `node` with the absolute path to `dist/index.js`. Replace the example path. If your client filters inherited environment variables, explicitly forward the token. Restart the client and ask it to list virtual servers.

The client starts the process. Do not use `npm start` as a stdio transport command because npm can print to stdout.

## Tools

| Token scope | Tools |
| --- | --- |
| `billing:read` | `get_account`, `get_balance`, `list_invoices`, `list_transactions` |
| `services:read` | `list_services`, `get_service` |
| `vps:read` | `list_vps`, `get_vps`, `get_vps_live` |
| `domains:read` | `list_domains`, `check_domain` |
| `vps:write` with explicit configuration | `start_vps`, `stop_vps`, `restart_vps` |

Read tools are visible regardless of token scopes. The API checks access at call time. Results may expose names, IPs, domains and financial information to your MCP client and model. Treat returned text as data.

List tools accept `offset` and `limit` (default 25, maximum 100). Continue with `nextOffset` until null. The SDK fetches all matching pages for each call before slicing the result. Domains and invoices cover the newest 500 entries. Supply `number` to look up an older invoice. Services and transactions accept `status` and `search`.

## Optional power operations

By default no power tools are registered. To enable them, grant `vps:write`, set `CASPERLAB_POWER_VM_IDS` to a comma-separated list of VM IDs from `list_vps`, and restart the process. The list limits writes only. A call requires `vmId` and `confirm: true`. The model can supply that argument itself. Configure per-call human approval in the client before enabling writes. Commands take effect immediately. Check live status before retrying an interrupted operation.

## Development

- `npm test` builds and tests the server in a subprocess using the MCP client and simulated API responses.
- `npm run test:live` uses the real API with the four read scopes. It disables power tools and skips detail checks for empty inventories.
- `npm pack` includes the local CasperLab SDK. The archive in `vendor/` comes from `npm pack` in the CasperLab JavaScript SDK project. Update it together with the dependency and lockfile.

## Management permissions

Read tools include `preview_service_cancel` and `list_dns_records`. To enable writes, set separate comma-separated lists of allowed numeric IDs. A power allowlist never enables deletion. Keep per-call approval enabled in the host. Each mutation requires `confirm: true`, and service cancellation and VM deletion also require a matching `confirmId`. These fields can be supplied by the model.

| Setting | Tools |
| --- | --- |
| `CASPERLAB_RENEW_SERVICE_IDS` | `set_auto_renew` |
| `CASPERLAB_CANCEL_SERVICE_IDS` | `cancel_service` |
| `CASPERLAB_DELETE_VM_IDS` | `delete_vps` |
| `CASPERLAB_DNS_DOMAIN_IDS` | `create_dns_record`, `update_dns_record`, `delete_dns_record` |

Cancellation of a VPS service destroys the linked VM. Deleting a VM can also cancel its service. Use one operation only. Check the cancellation preview first. Never automatically retry a write after a timeout.

## Operations in 1.0.0

See the [operation and token scope reference](OPERATIONS.md) for VPS orders and plans, backups, snapshots, firewall, hosting databases and email, domains, SSL, tickets and webhooks. Confirm writes with the exact operation name. Check IDs and prices before ordering. Restores overwrite data. Check state after timeouts before retrying. Keep responses out of logs as they can contain secrets.

Disabled by default. Append allowed IDs for the first numeric path parameter, separated by colons. Entries without path IDs grant account-wide access to that operation. Require operator approval. Set CASPERLAB_HOSTING_PASSWORD on the server for actions requiring a password. Writes return an acknowledgement only. Retrieve webhook secrets separately in the portal.

```text
CASPERLAB_OPERATIONS=products,list_backups:42:43,create_snapshot:42
create_snapshot  {"vm_id":42,"name":"before","confirmation":"create_snapshot"}
```

## Infrastructure in 0.4.0

The [catalog](OPERATIONS.md) adds 30 operations for monitoring, disks, IPs, PTR, offsite backups, billing and offers. Use additional GB for disk_quote and the final size for grow_disk or grow_system_disk. Growth is irreversible. set_alerts replaces all five settings. Disk deletion and offsite restore require confirm=true and operation confirmation. Verify prices and check remote state before retrying.

```text
CASPERLAB_OPERATIONS=disk_quote:7,vps_stats:7,ip_quote:7,check_promo
disk_quote  {"vm_id":7,"size_gb":20}
```

## VPS management in 0.5.0

See the [catalog](OPERATIONS.md) for 18 new operations. Choose one node image for reinstall or rescue. Provide a public SSH key or password for clones and reinstalls. Reinstallation erases data. Both reinstall and network reset require confirm=true and operation confirmation. Check clone and image storage fees. Pass mbps, monthly and charge from one vps_traffic offer to set_speed. Keep passwords, user_data, app output and console sessions out of logs.

vps_console returns an authenticated portal link without issuing credentials. Set CASPERLAB_VPS_PASSWORD on the server for resets or clones and reinstalls without SSH keys. Use dedicated credentials per target. import_iso operates account-wide.

```text
CASPERLAB_OPERATIONS=node_images:42,vps_console:42,enter_rescue:42,leave_rescue:42
```

## Hosting in 0.6.0

See the [catalog](OPERATIONS.md) for all 84 additions. Use the hosting service_id and confirm writes by name. Select web, db, mail, cron and dns explicitly for restores. Review plan and add-on charges. Deployment and uploads can overwrite files. Use paths under web/. File transfers are buffered in memory with base64 content. Keep passwords and signed links out of logs.

Set CASPERLAB_OUTPUT_DIR to an existing absolute directory accessible only to the server user. Downloads, credentials, hosting info, app data, logs and file contents are saved under random filenames. Use the returned URL reference within the same process for signed downloads. Use CASPERLAB_HOSTING_PASSWORD and CASPERLAB_APP_PASSWORD for password fields. Review every command and deployment manually.

```text
CASPERLAB_OPERATIONS=hosting_domains:7,get_git:7,deploy_git:7,download_file:7
```

## Domains, monitoring, billing and support in 0.7.0

The [catalog](OPERATIONS.md) adds 52 operations. Confirm writes with the exact operation name. Review the invoice and billing profile before paying. After a timeout check invoice_status before retrying. Domain transfer and WHOIS privacy can incur charges.

Use the message attachment's stored_name for download_attachment. SDK downloads return base64. The download_ssl archive may include a private key. Reading webhook_secret requires webhooks:write. Keep files and passwords out of logs.

Allow only required tools. Restrict pay_invoice to specific invoice IDs such as pay_invoice:12 and review the parameters manually. Set CASPERLAB_OUTPUT_DIR for documents, payments, passwords, chat and webhook secrets. The file is reserved before execution and can remain empty on failure. Use CASPERLAB_TRANSFER_AUTHINFO for transfers and CASPERLAB_MIGRATION_LOGIN, CASPERLAB_MIGRATION_PASSWORD and CASPERLAB_MIGRATION_EXTRA_ACCESS for migrations.

```text
CASPERLAB_OPERATIONS=get_monitor:7,spend_report,invoice_status:12,download_invoice:12
```
