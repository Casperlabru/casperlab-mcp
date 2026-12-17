// Loaded only in the offline test subprocess. Block all network traffic from the SDK.
globalThis.fetch = async (url, init) => {
  if (url.origin !== 'https://lk.casperlab.ru' || init.headers.Authorization !== 'Bearer dummy')
    throw new Error('Bad request')
  const path = url.pathname
  if (path === '/api/hosting/42/git') throw new Error('Invalid path')
  if (path === '/api/hosting/42/domains/example.org/git') return Response.json({ git: { branch: 'main', webhook_url: 'private' } })
  if (path === '/api/webhooks/42/secret') return Response.json({ secret: 'private' })
  if (path === '/api/invoices/42/download') return new Response('private')
  if (path === '/api/invoices/42/pay') return Response.json({ url: 'private' })
  if (path === '/api/hosting/42/files/download') return new Response('private')
  if (path === '/api/vms/42/app') return Response.json({ app: 'demo', text: 'private' })
  if (path === '/api/vms/42/reset-password' && JSON.parse(init.body).password === 'test-only-password')
    return Response.json({ message: 'private' })
  if (path === '/api/vms/42/disks/quote' && url.search === '?size_gb=20') return Response.json({ monthly: 40 })
  if (path === '/api/orders/promo-check' && init.method === 'POST') return Response.json({ discount: 10 })
  if (path === '/api/vms/42/snapshots' && init.method === 'POST' && JSON.parse(init.body).name === 'demo')
    return Response.json({ secret: 'private' })
  if (path === '/api/services/7/cancel') return Response.json({ cancellable: true, refund: 100 })
  if (path === '/api/services/7' && init.method === 'PUT')
    return Response.json({ id: 7, auto_renew: JSON.parse(init.body).auto_renew })
  if (path === '/api/domains/8/dns') return Response.json({ records: [], message: init.method })
  if (init.method === 'DELETE' && ['/api/vms/42', '/api/services/7'].includes(path))
    return Response.json({ message: 'deleted' })
  if (init.method === 'POST') {
    if (!/^\/api\/vms\/42\/(start|stop|restart)$/.test(path)) throw new Error('Unexpected operation')
    return Response.json({ message: path })
  }
  if (path === '/api/auth/user')
    return Response.json({ userData: { id: 1, name: 'demo', balance: '10.00', email: 'private' } })
  if (path === '/api/services/99') return new Response('private', { status: 403 })
  if (path === '/api/services/98') throw new Error('private')
  if (path === '/api/vms/42/live') return Response.json({ available: false })
  const vm = { id: 42, name: 'demo', status: 'running', user_data: 'private' }
  if (path === '/api/vms/42') return Response.json(vm)
  if (path === '/api/vms') return Response.json({
    data: [vm, { ...vm, id: 43 }], current_page: 1, last_page: 1,
  })
  if (path === '/api/domains/check')
    return Response.json({ results: [{ name: url.searchParams.get('q'), available: false }] })
  return new Response('', { status: 404 })
}
