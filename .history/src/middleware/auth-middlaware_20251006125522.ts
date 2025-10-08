import { verifyToken } from '@clerk/backend'
import type { NextFunction, Request, Response } from 'express'
import type { StructuredType } from 'typescript'

export interface AuthenticatedRequest extends Request {
  userId?: string
}
export async function authMiddleware(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers['authorization'] as string | undefined

    if (!authHeader) {
      return res.status(401).json({ message: 'Token não fornecido' })
    }

    const token = authHeader.split(' ')[1]
    const payload = await verifyToken(token, {
      secretKey: process.env.CLERK_SECRET_KEY as string,
    })

    req.userId = payload.sub

    next()
  } catch (error) {
    return res.status(401).json({ message: 'Token inválido' })
  }
}
