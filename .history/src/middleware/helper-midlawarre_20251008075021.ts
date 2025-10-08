import type { Request } from 'express'
import type { AuthenticatedRequest } from './auth-middlaware'

const publicRoutes = [{ method: 'POST', path: '/user/create' }]

export function isPublicRoute(req: Request): boolean {
  return publicRoutes.some((r) => r.method === req.method && req.originalUrl.endsWith(r.path))
}

export function isSpecialHeader(req: AuthenticatedRequest): boolean {
  // Webhook não precisa de userId
  if (req.headers['svix-signature']) return true

  // Insomnia ou outros testes
  if (req.headers['origin']?.includes('insomnia')) {
    req.userId = req.headers['user_from_insomnia'] as string
    return true
  }

  return false
}
