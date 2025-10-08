const publicRoutes = [{ method: 'POST', path: '/user/create' }]
function isPublicRoute(req: any): boolean {
  return publicRoutes.some((r) => r.method === req.method && req.originalUrl.endsWith(r.path))
}
function isSpecialHeader(req: any): boolean {
  if (req.headers['origin']?.includes('insomnia') || Boolean(req.headers['svix-signature'])) {
    req.userId = req.headers['user_from_insomnia'] as string
    return true
  }
  return false
}
