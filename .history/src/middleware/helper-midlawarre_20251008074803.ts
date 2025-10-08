const publicRoutes = [{ method: 'POST', path: '/user/create' }]
function isPublicRoute(req: any): boolean {
  return publicRoutes.some((r) => r.method === req.method && req.originalUrl.endsWith(r.path))
}
function isSpecialHeader(req: any): boolean {
  return req.headers['origin']?.includes('insomnia') || Boolean(req.headers['svix-signature'])
}
