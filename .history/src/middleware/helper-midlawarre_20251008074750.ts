const publicRoutes = [
  { method: 'POST', path: '/user/create' },
  // você pode adicionar outras rotas públicas aqui
]
function isPublicRoute(req: any): boolean {
  return publicRoutes.some(
    (r) => r.method === req.method && req.originalUrl.endsWith(r.path), // ou use regex para mais flexibilidade
  )
}
function isSpecialHeader(req: any): boolean {
  return req.headers['origin']?.includes('insomnia') || Boolean(req.headers['svix-signature'])
}
