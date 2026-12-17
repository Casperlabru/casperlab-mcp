# CasperLab API operations 1.0.0

Parameters are flat JSON objects. Path values are removed before sending the body. GET parameters are query strings. Confirm writes with the exact operation name. A dash indicates no fields. Types: s string, i integer, b boolean, a array, o object.

| Operation | Request | Required | Optional | Scope |
|---|---|---|---|---|
| `products` | `GET /products` | - | category:s, vps_offers:i | orders:read |
| `regions` | `GET /products/regions` | - | - | orders:read |
| `iso_images` | `GET /vms/iso` | - | - | vps:read |
| `vps_availability` | `POST /orders/vps-availability` | product_id:i | iso_image_id:i, image_id:i, app:s, user_data:b, offsite_backup:b | orders:write |
| `order_vps` | `POST /orders` | product_id:i, billing_period:i, region_id:i | hostname:s, iso_image_id:i, image_id:i, ssh_keys:s, password:s, app:s, app_terms:b, user_data:s, promo_code:s, welcome:b, offsite_backup:b, offer:s | orders:write |
| `vps_plans` | `GET /vms/{vm_id}/plans` | vm_id:i | - | vps:read |
| `change_plan` | `POST /vms/{vm_id}/plan` | vm_id:i, product_id:i | reboot:b, offer:s | vps:write |
| `list_backups` | `GET /vms/{vm_id}/backups` | vm_id:i | - | vps:read |
| `backup_settings` | `PUT /vms/{vm_id}/backups/settings` | vm_id:i, enabled:b, schedule:s | - | vps:write |
| `create_backup` | `POST /vms/{vm_id}/backups` | vm_id:i | note:s | vps:write |
| `restore_backup` | `POST /vms/{vm_id}/backups/restore` | vm_id:i, volid:s, confirm:b | - | vps:write |
| `delete_backup` | `DELETE /vms/{vm_id}/backups` | vm_id:i, volid:s | - | vps:write |
| `list_snapshots` | `GET /vms/{vm_id}/snapshots` | vm_id:i | - | vps:read |
| `create_snapshot` | `POST /vms/{vm_id}/snapshots` | vm_id:i | name:s, description:s | vps:write |
| `delete_snapshot` | `DELETE /vms/{vm_id}/snapshots/{snapshot}` | vm_id:i, snapshot:s | - | vps:write |
| `rollback_snapshot` | `POST /vms/{vm_id}/snapshots/{snapshot}/rollback` | vm_id:i, snapshot:s | - | vps:write |
| `get_firewall` | `GET /vms/{vm_id}/firewall` | vm_id:i | - | vps:read |
| `set_firewall` | `PUT /vms/{vm_id}/firewall` | vm_id:i, enabled:b, policy_in:s, rules:a | - | vps:write |
| `list_databases` | `GET /hosting/{service_id}/databases` | service_id:i | - | hosting:read |
| `create_database` | `POST /hosting/{service_id}/databases` | service_id:i, name:s, password:s | user:s | hosting:write |
| `database_password` | `PUT /hosting/{service_id}/databases/{database}` | service_id:i, database:s, password:s | - | hosting:write |
| `delete_database` | `DELETE /hosting/{service_id}/databases/{database}` | service_id:i, database:s | - | hosting:write |
| `mail_domains` | `GET /hosting/{service_id}/mail` | service_id:i | - | hosting:read |
| `list_mailboxes` | `GET /hosting/{service_id}/mail/{domain}` | service_id:i, domain:s | - | hosting:read |
| `create_mailbox` | `POST /hosting/{service_id}/mail/{domain}` | service_id:i, domain:s, account:s, password:s | quota_mb:i | hosting:write |
| `mailbox_password` | `PUT /hosting/{service_id}/mail/{domain}/{mailbox}` | service_id:i, domain:s, mailbox:s, password:s | - | hosting:write |
| `delete_mailbox` | `DELETE /hosting/{service_id}/mail/{domain}/{mailbox}` | service_id:i, domain:s, mailbox:s | - | hosting:write |
| `mailbox_settings` | `GET /hosting/{service_id}/mail/{domain}/{mailbox}/settings` | service_id:i, domain:s, mailbox:s | - | hosting:read |
| `update_mailbox` | `PUT /hosting/{service_id}/mail/{domain}/{mailbox}/settings` | service_id:i, domain:s, mailbox:s | quota_mb:i, forwards:a, forward_only:b, autoreply:s | hosting:write |
| `domain_contacts` | `GET /domain-contacts` | - | - | domains:read |
| `get_domain` | `GET /domains/{domain_id}` | domain_id:i | - | domains:read |
| `register_domain` | `POST /domains` | name:s, domain_contact_id:i, expected_price:i | auto_renew:b, privacy:b, hosting_service_id:i | domains:write |
| `renew_domain` | `POST /domains/{domain_id}/renew` | domain_id:i, expected_price:i | - | domains:write |
| `ssl_plans` | `GET /ssl/plans` | - | - | ssl:read |
| `list_ssl` | `GET /ssl` | - | - | ssl:read |
| `get_ssl` | `GET /ssl/{certificate_id}` | certificate_id:i | - | ssl:read |
| `order_ssl` | `POST /ssl` | plan:s, domain:s, period_years:i, expected_price:i | hosting_service_id:i, approver_email:s, organization:o, csr:s | ssl:write |
| `renew_ssl` | `POST /ssl/{certificate_id}/renew` | certificate_id:i, period_years:i, expected_price:i | csr:s | ssl:write |
| `ssl_auto_renew` | `PUT /ssl/{certificate_id}/auto-renew` | certificate_id:i, auto_renew:b | - | ssl:write |
| `install_ssl` | `POST /ssl/{certificate_id}/install` | certificate_id:i, hosting_service_id:i | - | ssl:write |
| `install_ssl_vm` | `POST /ssl/{certificate_id}/install/vm` | certificate_id:i, vm_id:i | path:s, reload:s | ssl:write |
| `list_tickets` | `GET /tickets` | - | page:i, per_page:i, status:s, search:s | tickets:read |
| `get_ticket` | `GET /tickets/{ticket_id}` | ticket_id:i | - | tickets:read |
| `create_ticket` | `POST /tickets` | subject:s, department:s, priority:s, message:s | - | tickets:write |
| `reply_ticket` | `POST /tickets/{ticket_id}/reply` | ticket_id:i, message:s | - | tickets:write |
| `edit_ticket_message` | `PUT /tickets/{ticket_id}/messages/{message_id}` | ticket_id:i, message_id:i, message:s | - | tickets:write |
| `close_ticket` | `POST /tickets/{ticket_id}/close` | ticket_id:i | - | tickets:write |
| `reopen_ticket` | `POST /tickets/{ticket_id}/reopen` | ticket_id:i | - | tickets:write |
| `rate_ticket` | `POST /tickets/{ticket_id}/rating` | ticket_id:i, score:i | comment:s | tickets:write |
| `list_webhooks` | `GET /webhooks` | - | - | webhooks:read |
| `create_webhook` | `POST /webhooks` | url:s, events:a | description:s, enabled:b | webhooks:write |
| `update_webhook` | `PUT /webhooks/{webhook_id}` | webhook_id:i | url:s, events:a, description:s, enabled:b | webhooks:write |
| `delete_webhook` | `DELETE /webhooks/{webhook_id}` | webhook_id:i | - | webhooks:write |
| `test_webhook` | `POST /webhooks/{webhook_id}/test` | webhook_id:i | - | webhooks:write |
| `rotate_webhook_secret` | `POST /webhooks/{webhook_id}/secret` | webhook_id:i | - | webhooks:write |
| `webhook_deliveries` | `GET /webhooks/{webhook_id}/deliveries` | webhook_id:i | page:i | webhooks:read |
| `get_delivery` | `GET /webhooks/deliveries/{delivery_id}` | delivery_id:i | - | webhooks:read |
| `redeliver` | `POST /webhooks/deliveries/{delivery_id}/redeliver` | delivery_id:i | - | webhooks:write |
| `vps_tasks` | `GET /vms/{vm_id}/tasks` | vm_id:i | page:i | vps:read |
| `vps_stats` | `GET /vms/{vm_id}/stats` | vm_id:i | timeframe:s | vps:read |
| `set_alerts` | `PUT /vms/{vm_id}/alerts` | vm_id:i, cpu:i, mem:i, disk:i, down:b, cooldown_hours:i | - | vps:write |
| `vps_traffic` | `GET /vms/{vm_id}/traffic` | vm_id:i | - | vps:read |
| `list_disks` | `GET /vms/{vm_id}/disks` | vm_id:i | - | vps:read |
| `disk_quote` | `GET /vms/{vm_id}/disks/quote` | vm_id:i, size_gb:i | - | vps:read |
| `add_disk` | `POST /vms/{vm_id}/disks` | vm_id:i, size_gb:i | - | vps:write |
| `grow_system_disk` | `POST /vms/{vm_id}/disks/system` | vm_id:i, size_gb:i | - | vps:write |
| `grow_disk` | `PUT /vms/{vm_id}/disks/{volume_id}` | vm_id:i, volume_id:i, size_gb:i | - | vps:write |
| `delete_disk` | `DELETE /vms/{vm_id}/disks/{volume_id}` | vm_id:i, volume_id:i, confirm:b | - | vps:write |
| `set_ptr` | `PUT /vms/{vm_id}/ips/{ip_id}/ptr` | vm_id:i, ip_id:i, ptr:s | - | vps:write |
| `ip_quote` | `GET /vms/{vm_id}/ips/quote` | vm_id:i | - | vps:read |
| `add_ipv4` | `POST /vms/{vm_id}/ips` | vm_id:i | - | vps:write |
| `remove_ip` | `DELETE /vms/{vm_id}/ips/{ip_id}` | vm_id:i, ip_id:i | - | vps:write |
| `enable_ipv6` | `POST /vms/{vm_id}/ip6` | vm_id:i | - | vps:write |
| `list_offsite` | `GET /vms/{vm_id}/offsite` | vm_id:i | - | vps:read |
| `enable_offsite` | `POST /vms/{vm_id}/offsite` | vm_id:i | - | vps:write |
| `disable_offsite` | `DELETE /vms/{vm_id}/offsite` | vm_id:i | - | vps:write |
| `create_offsite_backup` | `POST /vms/{vm_id}/offsite/copies` | vm_id:i | note:s | vps:write |
| `delete_offsite_backup` | `DELETE /vms/{vm_id}/offsite/copies` | vm_id:i, volid:s | - | vps:write |
| `restore_offsite_backup` | `POST /vms/{vm_id}/offsite/restore` | vm_id:i, volid:s, confirm:b | - | vps:write |
| `renew_service` | `POST /services/{service_id}/renew` | service_id:i | billing_period:i | services:write |
| `change_period` | `POST /services/{service_id}/period` | service_id:i, billing_period:i | - | services:write |
| `change_billing` | `POST /services/{service_id}/billing` | service_id:i, mode:s | billing_period:i | services:write |
| `pause_service` | `POST /services/{service_id}/pause` | service_id:i | - | services:write |
| `resume_service` | `POST /services/{service_id}/resume` | service_id:i | - | services:write |
| `check_promo` | `POST /orders/promo-check` | promo_code:s, product_id:i, billing_period:i | - | orders:write |
| `trial_status` | `GET /orders/trial` | - | - | orders:read |
| `welcome_status` | `GET /orders/welcome` | - | - | orders:read |
| `offsite_offer` | `GET /orders/offsite` | - | - | orders:read |
| `reinstall_vps` | `POST /vms/{vm_id}/reinstall` | vm_id:i, confirm:b | iso_image_id:i, image_id:i, password:s, ssh_keys:s, app:s, app_terms:b, user_data:s | vps:write |
| `reset_vps_password` | `POST /vms/{vm_id}/reset-password` | vm_id:i, password:s | - | vps:write |
| `vps_app` | `GET /vms/{vm_id}/app` | vm_id:i | - | vps:read |
| `set_user_data` | `PUT /vms/{vm_id}/user-data` | vm_id:i, user_data:s | - | vps:write |
| `vps_console` | `POST /vms/{vm_id}/console` | vm_id:i | - | vps:write |
| `vps_apps` | `GET /vms/apps` | - | - | vps:read |
| `format_disk` | `POST /vms/{vm_id}/disks/{volume_id}/format` | vm_id:i, volume_id:i, mount:s | - | vps:write |
| `list_images` | `GET /vms/images` | - | - | vps:read |
| `import_iso` | `POST /vms/images/iso` | name:s, url:s | vm_id:i | vps:write |
| `delete_image` | `DELETE /vms/images/{image_id}` | image_id:i | - | vps:write |
| `node_images` | `GET /vms/{vm_id}/images` | vm_id:i | - | vps:read |
| `node_iso_images` | `GET /vms/{vm_id}/iso` | vm_id:i | - | vps:read |
| `create_image` | `POST /vms/{vm_id}/images` | vm_id:i, name:s | - | vps:write |
| `clone_vps` | `POST /vms/{vm_id}/clone` | vm_id:i, billing_period:i | product_id:i, hostname:s, password:s, ssh_keys:s, offer:s | vps:write |
| `set_speed` | `PUT /vms/{vm_id}/speed` | vm_id:i, mbps:i, monthly:i, charge:i | - | vps:write |
| `reset_network` | `POST /vms/{vm_id}/network/reset` | vm_id:i, confirm:b | - | vps:write |
| `enter_rescue` | `POST /vms/{vm_id}/rescue` | vm_id:i | iso_image_id:i, image_id:i | vps:write |
| `leave_rescue` | `DELETE /vms/{vm_id}/rescue` | vm_id:i | - | vps:write |
| `download_hosting_backup` | `GET /hosting/{service_id}/backups/{backup}/file` | service_id:i, url:s | - | hosting:read |
| `download_site_export` | `GET /hosting/{service_id}/exports/{export_id}/files/{token}` | service_id:i, url:s | - | hosting:read |
| `download_database_dump` | `GET /hosting/{service_id}/database-dumps/{token}` | service_id:i, url:s | - | hosting:read |
| `hosting_info` | `GET /hosting/{service_id}` | service_id:i | refresh:i | hosting:read |
| `reset_hosting_password` | `POST /hosting/{service_id}/password` | service_id:i | - | hosting:write |
| `hosting_plans` | `GET /hosting/{service_id}/plans` | service_id:i | - | hosting:read |
| `change_hosting_plan` | `POST /hosting/{service_id}/plan` | service_id:i, product_id:i | - | hosting:write |
| `hosting_domains` | `GET /hosting/{service_id}/domains` | service_id:i | - | hosting:read |
| `add_hosting_domain` | `POST /hosting/{service_id}/domains` | service_id:i, domain:s | - | hosting:write |
| `delete_hosting_domain` | `DELETE /hosting/{service_id}/domains/{domain}` | service_id:i, domain:s | - | hosting:write |
| `add_alias` | `POST /hosting/{service_id}/domains/{domain}/aliases` | service_id:i, domain:s, alias:s | - | hosting:write |
| `delete_alias` | `DELETE /hosting/{service_id}/domains/{domain}/aliases/{alias}` | service_id:i, domain:s, alias:s | - | hosting:write |
| `issue_hosting_ssl` | `POST /hosting/{service_id}/domains/{domain}/ssl` | service_id:i, domain:s | - | hosting:write |
| `remove_hosting_ssl` | `DELETE /hosting/{service_id}/domains/{domain}/ssl` | service_id:i, domain:s | - | hosting:write |
| `domain_logs` | `GET /hosting/{service_id}/domains/{domain}/logs` | service_id:i, domain:s | type:s, lines:i | hosting:read |
| `hosting_apps` | `GET /hosting/{service_id}/apps` | service_id:i | - | hosting:read |
| `hosting_app_catalog` | `GET /hosting/{service_id}/apps/catalog` | service_id:i | - | hosting:read |
| `check_app_updates` | `POST /hosting/{service_id}/apps/{app_id}/updates/check` | service_id:i, app_id:i | - | hosting:write |
| `update_hosting_app` | `POST /hosting/{service_id}/apps/{app_id}/update` | service_id:i, app_id:i | - | hosting:write |
| `hosting_app_login` | `POST /hosting/{service_id}/apps/{app_id}/login` | service_id:i, app_id:i | - | hosting:write |
| `install_hosting_app` | `POST /hosting/{service_id}/domains/{domain}/apps` | service_id:i, domain:s, app:s | title:s, admin_user:s, admin_email:s, admin_password:s, locale:s, clean:b | hosting:write |
| `change_php` | `PUT /hosting/{service_id}/domains/{domain}/php` | service_id:i, domain:s, template:s | - | hosting:write |
| `add_ftp` | `POST /hosting/{service_id}/domains/{domain}/ftp` | service_id:i, domain:s, username:s, password:s | path:s | hosting:write |
| `ftp_password` | `PUT /hosting/{service_id}/domains/{domain}/ftp/{ftp_user}` | service_id:i, domain:s, ftp_user:s, password:s | - | hosting:write |
| `delete_ftp` | `DELETE /hosting/{service_id}/domains/{domain}/ftp/{ftp_user}` | service_id:i, domain:s, ftp_user:s | - | hosting:write |
| `list_cron` | `GET /hosting/{service_id}/cron` | service_id:i | - | hosting:read |
| `add_cron` | `POST /hosting/{service_id}/cron` | service_id:i, min:s, hour:s, day:s, month:s, wday:s, command:s | - | hosting:write |
| `delete_cron` | `DELETE /hosting/{service_id}/cron/{job}` | service_id:i, job:s | - | hosting:write |
| `hosting_backups` | `GET /hosting/{service_id}/backups` | service_id:i | - | hosting:read |
| `create_hosting_backup` | `POST /hosting/{service_id}/backups` | service_id:i | - | hosting:write |
| `restore_hosting_backup` | `POST /hosting/{service_id}/backups/{backup}/restore` | service_id:i, backup:s, web:r, db:r, mail:r, cron:b, dns:b | - | hosting:write |
| `prepare_hosting_backup` | `POST /hosting/{service_id}/backups/{backup}/download` | service_id:i, backup:s | - | hosting:write |
| `delete_hosting_backup` | `DELETE /hosting/{service_id}/backups/{backup}` | service_id:i, backup:s | - | hosting:write |
| `get_web` | `GET /hosting/{service_id}/domains/{domain}/web` | service_id:i, domain:s | - | hosting:read |
| `update_web` | `PUT /hosting/{service_id}/domains/{domain}/web` | service_id:i, domain:s | ssl_force:b, redirect:s, redirect_url:s, template:s, wordpress_directory:s, fastcgi_cache:b, fastcgi_duration:s | hosting:write |
| `purge_cache` | `POST /hosting/{service_id}/domains/{domain}/cache/purge` | service_id:i, domain:s | - | hosting:write |
| `update_web_stats` | `PUT /hosting/{service_id}/domains/{domain}/stats` | service_id:i, domain:s, enabled:b | password:s | hosting:write |
| `get_git` | `GET /hosting/{service_id}/domains/{domain}/git` | service_id:i, domain:s | - | hosting:read |
| `configure_git` | `PUT /hosting/{service_id}/domains/{domain}/git` | service_id:i, domain:s, repo_url:s, branch:s | composer:b | hosting:write |
| `deploy_git` | `POST /hosting/{service_id}/domains/{domain}/git/deploy` | service_id:i, domain:s | - | hosting:write |
| `delete_git` | `DELETE /hosting/{service_id}/domains/{domain}/git` | service_id:i, domain:s | - | hosting:write |
| `add_http_auth` | `POST /hosting/{service_id}/domains/{domain}/httpauth` | service_id:i, domain:s, user:s, password:s | - | hosting:write |
| `delete_http_auth` | `DELETE /hosting/{service_id}/domains/{domain}/httpauth/{user}` | service_id:i, domain:s, user:s | - | hosting:write |
| `set_catchall` | `PUT /hosting/{service_id}/mail/{domain}/catchall` | service_id:i, domain:s, email:s | - | hosting:write |
| `mail_protection` | `PUT /hosting/{service_id}/mail/{domain}/protection` | service_id:i, domain:s | antispam:b, antivirus:b | hosting:write |
| `php_settings` | `GET /hosting/{service_id}/domains/{domain}/php-settings` | service_id:i, domain:s | - | hosting:read |
| `update_php_settings` | `PUT /hosting/{service_id}/domains/{domain}/php-settings` | service_id:i, domain:s, memory_limit_mb:I, upload_max_mb:I, max_execution_time:I, max_input_vars:I, display_errors:B | - | hosting:write |
| `error_pages` | `GET /hosting/{service_id}/domains/{domain}/error-pages` | service_id:i, domain:s | - | hosting:read |
| `update_error_page` | `PUT /hosting/{service_id}/domains/{domain}/error-pages` | service_id:i, domain:s, page:s, content:s | - | hosting:write |
| `dump_database` | `POST /hosting/{service_id}/databases/{database}/dump` | service_id:i, database:s | - | hosting:write |
| `phpmyadmin` | `POST /hosting/{service_id}/databases/{database}/phpmyadmin` | service_id:i, database:s | - | hosting:write |
| `hosting_ssh_keys` | `GET /hosting/{service_id}/ssh-keys` | service_id:i | - | hosting:read |
| `set_hosting_ssh` | `PUT /hosting/{service_id}/ssh` | service_id:i, console:b | - | hosting:write |
| `add_hosting_ssh_key` | `POST /hosting/{service_id}/ssh-keys` | service_id:i, key:s | - | hosting:write |
| `delete_hosting_ssh_key` | `DELETE /hosting/{service_id}/ssh-keys/{key_ref}` | service_id:i, key_ref:s | - | hosting:write |
| `hosting_addons` | `GET /hosting/{service_id}/addons` | service_id:i | - | hosting:read |
| `update_hosting_addons` | `PUT /hosting/{service_id}/addons` | service_id:i | disk:i, sites:i, mailboxes:i, databases:i | hosting:write |
| `hosting_stats` | `GET /hosting/{service_id}/stats` | service_id:i | range:s, domain:s | hosting:read |
| `hosting_security` | `GET /hosting/{service_id}/security` | service_id:i | - | hosting:read |
| `scan_hosting` | `POST /hosting/{service_id}/security/scan` | service_id:i | - | hosting:write |
| `ignore_finding` | `POST /hosting/{service_id}/security/ignore` | service_id:i, sha1:s | - | hosting:write |
| `delete_finding` | `POST /hosting/{service_id}/security/delete` | service_id:i, sha1:s | - | hosting:write |
| `list_stagings` | `GET /hosting/{service_id}/stagings` | service_id:i | - | hosting:read |
| `preview_staging` | `GET /hosting/{service_id}/domains/{domain}/staging` | service_id:i, domain:s | - | hosting:read |
| `create_staging` | `POST /hosting/{service_id}/domains/{domain}/staging` | service_id:i, domain:s, mode:s | - | hosting:write |
| `delete_staging` | `DELETE /hosting/{service_id}/stagings/{staging_id}` | service_id:i, staging_id:i | - | hosting:write |
| `list_site_copies` | `GET /hosting/{service_id}/copies` | service_id:i | - | hosting:read |
| `preview_site_copy` | `GET /hosting/{service_id}/domains/{domain}/copy` | service_id:i, domain:s | - | hosting:read |
| `copy_site` | `POST /hosting/{service_id}/domains/{domain}/copy` | service_id:i, domain:s, target:s | with_db:b, overwrite:b | hosting:write |
| `delete_site_copy` | `DELETE /hosting/{service_id}/copies/{copy_id}` | service_id:i, copy_id:i | - | hosting:write |
| `list_site_exports` | `GET /hosting/{service_id}/exports` | service_id:i | - | hosting:read |
| `export_site` | `POST /hosting/{service_id}/domains/{domain}/export` | service_id:i, domain:s | with_db:b | hosting:write |
| `delete_site_export` | `DELETE /hosting/{service_id}/exports/{export_id}` | service_id:i, export_id:i | - | hosting:write |
| `list_files` | `GET /hosting/{service_id}/files` | service_id:i | path:s | hosting:read |
| `read_file` | `GET /hosting/{service_id}/files/content` | service_id:i, path:s | - | hosting:read |
| `write_file` | `PUT /hosting/{service_id}/files/content` | service_id:i, path:s, content:s | - | hosting:write |
| `upload_files` | `POST /hosting/{service_id}/files/upload` | service_id:i, path:s, files:a | - | hosting:write |
| `download_file` | `GET /hosting/{service_id}/files/download` | service_id:i, path:s | - | hosting:read |
| `make_directory` | `POST /hosting/{service_id}/files/mkdir` | service_id:i, path:s, name:s | - | hosting:write |
| `rename_file` | `POST /hosting/{service_id}/files/rename` | service_id:i, path:s, name:s | - | hosting:write |
| `chmod_file` | `POST /hosting/{service_id}/files/chmod` | service_id:i, path:s, mode:s | - | hosting:write |
| `extract_archive` | `POST /hosting/{service_id}/files/extract` | service_id:i, path:s | - | hosting:write |
| `delete_file` | `DELETE /hosting/{service_id}/files` | service_id:i, path:s | - | hosting:write |
| `mail_dns` | `GET /hosting/{service_id}/mail/{domain}/dns` | service_id:i, domain:s | - | hosting:read |
| `service_statistics` | `GET /services/statistics` | - | - | services:read |
| `storage_password` | `POST /services/{service_id}/storage/password` | service_id:i | reset:b | services:write |
| `get_monitor` | `GET /services/{service_id}/monitor` | service_id:i | - | services:read |
| `update_monitor` | `PUT /services/{service_id}/monitor` | service_id:i | url:s, interval_minutes:i, keyword:s, paused:b | services:write |
| `check_monitor` | `POST /services/{service_id}/monitor/check` | service_id:i | - | services:write |
| `dashboard_statistics` | `GET /dashboard/statistics` | - | - | services:read |
| `dashboard_services` | `GET /dashboard/services` | - | - | services:read |
| `dns_info` | `GET /domains/dns-info` | - | - | domains:read |
| `transfer_domain` | `POST /domains/transfer` | name:s, authinfo:s, domain_contact_id:i, expected_price:i | auto_renew:b | domains:write |
| `set_nameservers` | `PUT /domains/{domain_id}/nameservers` | domain_id:i, nameservers:a | - | domains:write |
| `domain_hosting` | `GET /domains/{domain_id}/hosting` | domain_id:i | - | domains:read |
| `attach_domain_hosting` | `POST /domains/{domain_id}/hosting` | domain_id:i, service_id:i | - | domains:write |
| `detach_domain_hosting` | `DELETE /domains/{domain_id}/hosting` | domain_id:i | - | domains:write |
| `set_domain_lock` | `PUT /domains/{domain_id}/lock` | domain_id:i, locked:b | - | domains:write |
| `set_domain_privacy` | `PUT /domains/{domain_id}/privacy` | domain_id:i, enabled:b | - | domains:write |
| `get_dnssec` | `GET /domains/{domain_id}/dnssec` | domain_id:i | - | domains:read |
| `set_dnssec` | `POST /domains/{domain_id}/dnssec` | domain_id:i | enabled:b, records:a | domains:write |
| `set_domain_contact` | `PUT /domains/{domain_id}/contact` | domain_id:i, domain_contact_id:i | - | domains:write |
| `domain_forwarding` | `GET /domains/{domain_id}/forwarding` | domain_id:i | - | domains:read |
| `set_domain_forward` | `PUT /domains/{domain_id}/forward` | domain_id:i, target_url:s | code:i | domains:write |
| `delete_domain_forward` | `DELETE /domains/{domain_id}/forward` | domain_id:i | - | domains:write |
| `set_mail_forwards` | `PUT /domains/{domain_id}/mail-forwards` | domain_id:i, aliases:a | - | domains:write |
| `delete_mail_forwards` | `DELETE /domains/{domain_id}/mail-forwards` | domain_id:i | - | domains:write |
| `get_domain_contact` | `GET /domain-contacts/{contact_id}` | contact_id:i | - | domains:read |
| `transaction_statistics` | `GET /transactions/statistics` | - | - | billing:read |
| `spend_report` | `GET /transactions/spend` | - | from:s, to:s, months:i, group:s | billing:read |
| `download_spend` | `GET /transactions/spend/export` | - | from:s, to:s, months:i, group:s | billing:read |
| `billing_profiles` | `GET /billing-profiles` | - | - | billing:read |
| `create_invoice` | `POST /invoices` | billing_profile_id:i, amount:i | description:s | billing:write |
| `merge_invoices` | `POST /invoices/merge` | invoice_ids:a | - | billing:write |
| `pay_invoice` | `POST /invoices/{invoice_id}/pay` | invoice_id:i, billing_profile_id:i, payment_method:s | balance_amount:i, save_payment_method:b, return_to:s | billing:write |
| `download_invoice` | `GET /invoices/{invoice_id}/download` | invoice_id:i | - | billing:read |
| `invoice_status` | `GET /invoices/{invoice_id}/status` | invoice_id:i | - | billing:read |
| `delete_invoice` | `DELETE /invoices/{invoice_id}` | invoice_id:i | - | billing:write |
| `invoice_link` | `POST /invoices/{invoice_id}/link` | invoice_id:i | - | billing:write |
| `send_invoice` | `POST /invoices/{invoice_id}/send` | invoice_id:i, email:s | note:s | billing:write |
| `list_documents` | `GET /documents` | - | - | billing:read |
| `download_act` | `GET /documents/act` | month:s | billing_profile_id:i | billing:read |
| `download_reconciliation` | `GET /documents/reconciliation` | from:s, to:s | billing_profile_id:i | billing:read |
| `download_transactions` | `GET /documents/transactions.csv` | - | from:s, to:s | billing:read |
| `chat_presence` | `GET /chat/presence` | - | - | tickets:read |
| `get_chat` | `GET /chat` | - | seen:b | tickets:read |
| `send_chat` | `POST /chat` | message:s | - | tickets:write |
| `close_chat` | `POST /chat/close` | - | - | tickets:write |
| `request_callback` | `POST /chat/callback` | phone:s | when:s | tickets:write |
| `unread_tickets` | `GET /tickets/unread` | - | - | tickets:read |
| `vote_message` | `POST /tickets/{ticket_id}/messages/{message_id}/vote` | ticket_id:i, message_id:i, vote:i | - | tickets:write |
| `download_attachment` | `GET /tickets/{ticket_id}/messages/{message_id}/attachments/{filename}` | ticket_id:i, message_id:i, filename:s | - | tickets:read |
| `migration_sources` | `GET /migrations/sources` | - | - | tickets:read |
| `create_migration` | `POST /migrations` | sites:s, source:s | service_id:i, panel_url:s, login:s, password:s, extra_access:s, comment:s | tickets:write |
| `download_ssl` | `GET /ssl/{certificate_id}/download` | certificate_id:i | - | ssl:read |
| `webhook_secret` | `GET /webhooks/{webhook_id}/secret` | webhook_id:i | - | webhooks:read + webhooks:write |

## Infrastructure operations in 0.4.0

* vps_stats timeframe accepts hour, day, week, month or year. vps_tasks accepts page.
* set_alerts replaces all five settings. cpu, mem and disk accept 0 (off) or 50вЂ“100 percent. cooldown_hours accepts 1вЂ“72.
* disk_quote takes the additional GB. grow_disk and grow_system_disk take the final size in GB. Growth cannot be undone. Use volume_id from list_disks.
* ip_quote returns the IP IDs for set_ptr and remove_ip. Use an empty ptr to clear it. enable_ipv6 may require a reboot.
* delete_disk and restore_offsite_backup require confirm=true as well as the operation name. Restoration overwrites data. Get volid from list_offsite.
* change_billing mode accepts hourly or monthly. Renewals, period changes and promo checks accept billing_period of 1, 3, 6 or 12 months.
* check_promo uses POST and needs orders:write and confirmation. It returns a quote without placing an order.
* Charges can apply to disks, extra IPs, offsite backups and service changes. Check current prices before execution. Never blindly retry a timeout.

## VPS operations in 0.5.0

* reinstall_vps and enter_rescue require exactly one of iso_image_id or image_id. Use a template for reinstall and an ISO for rescue. Select images available on the target node.
* clone_vps and reinstall_vps require password or public ssh_keys. Windows requires a password. Use 8вЂ“64 characters. Clones are paid orders. Storage for templates may incur charges.
* reinstall_vps destroys data. Both reinstall_vps and reset_network require confirm=true. Make an independent backup before proceeding.
* set_user_data saves cloud-init for the next install. An empty string clears it. Omission during reinstall preserves saved data.
* set_speed takes mbps, monthly and charge from one current vps_traffic speed_options entry. Recheck prices before confirming.
* format_disk creates ext4 on an empty additional disk in a running guest. Use a dedicated mount such as /mnt/data. Check the VM and volume ID first.
* vps_console returns temporary noVNC credentials (120 seconds) or a null ws_url if unavailable. Never log the response. vps_app text may contain installer secrets.
* import_iso requires a public HTTPS URL. Avoid embedded credentials. Poll node_images for readiness.

## Hosting in 0.6.0

* Use the hosting service_id. Writes require confirmation by operation name. A plan or add-on change can incur charges. Restoring a backup or deploying can overwrite data.
* r accepts a boolean or list of names. Set web, db, mail, cron and dns explicitly when restoring. I and B are nullable integer and boolean settings. Send all five PHP settings, using null to reset individual values.
* Use paths under web/. upload_files accepts path and files as an array of 1вЂ“20 objects with name and base64. The client sends multipart files. download_file returns a base64 field.
* Pass the unmodified temporary url and service_id to download_hosting_backup, download_database_dump or download_site_export. Get URLs from prepare_hosting_backup, dump_database or list_site_exports. The signed GET uses no bearer token. Responses contain base64. Transfers are buffered in memory.
* Treat application logins, database sessions, signed URLs, Git hooks, passwords, file contents and logs as secrets. Do not retry destructive operations automatically.

## Domains, services, billing and support in 0.7.0

* set_nameservers takes 2–4 unique hostnames. set_domain_lock protects changes in the portal. WHOIS privacy can cost money. For transfer_domain check expected_price and supply a private authinfo code. Contact changes can require external identification.
* Check get_dnssec first. For own or registrar DNS send enabled. For external DNS use records (up to 8 DS or DNSKEY strings) or enabled=false to disable. set_mail_forwards replaces all aliases, e.g. [{"alias":"info","targets":["user@example.org"]}]. Use up to 10 aliases and 5 targets per alias. Redirect code is 301 or 302.
* update_monitor accepts intervals of 1, 3, 5, 10, 15, 30 or 60 minutes. An empty keyword clears the check. storage_password returns credentials and reset=true rotates them.
* spend_report and download_spend accept from/to dates, months (1–36) and group (service or category). Use YYYY-MM for download_act, YYYY-MM-DD for dates.
* create_invoice creates a top-up of 100–1000000 RUB. merge_invoices requires at least two pending invoice IDs. pay_invoice takes bank_transfer, yukassa, sbp, heleket or balance. A top-up cannot be paid from balance. Check invoice_status before retrying any interrupted payment. send_invoice emails a payment link.
* vote_message accepts -1, 0 or 1. Use stored_name as filename in download_attachment. For create_migration select source from migration_sources. Keep login, password and extra_access out of logs.
* All download_ operations return base64 in memory. The seven new downloads use authenticated GET. SSL archives may include private keys. webhook_secret also requires webhooks:write. The portal masks passport details for API tokens.
