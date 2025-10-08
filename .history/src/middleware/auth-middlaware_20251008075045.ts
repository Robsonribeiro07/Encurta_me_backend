import { verifyToken } from '@clerk/backend'
import type { NextFunction, Request, Response } from 'express'
import { BadRequestError } from '../controllers/erros/http-erros'
import { isPublicRoute, isSpecialHeader } from './helper-midlawarre'

export interface AuthenticatedRequest extends Request {
  userId?: string
}
export async function authMiddleware(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    if (isPublicRoute(req) || isSpecialHeader(req)) {
    }
    if (req.headers['origin']?.includes('insomnia')) {
      console.log('Insomnia request - skipping auth middleware')
      req.userId = req.headers['user_from_insomnia'] as string
      return next()
    }

    if (req.headers['svix-signature']) {
      console.log('Webhook request - skipping auth middleware')
      return next()
    }
    const authHeader = req.headers['authorization'] as string | undefined

    if (!authHeader) {
      throw new BadRequestError('token ausente')
    }

    const token = authHeader.split(' ')[1]
    const payload = await verifyToken(token, {
      secretKey: process.env.CLERK_SECRET_KEY as string,
    })

    if (!payload) {
      throw new BadRequestError('token inválido')
    }

    req.userId = payload.sub

    next()
  } catch (error) {
    return res.status(401).json({ message: 'Token inválido' })
  }
}
