import type { NextFunction, Request, Response } from 'express'
import { HttpError } from '../controllers/erros/http-erros'
export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  if (err instanceof HttpError) {
    res.status(err.statusCode).json({ message: err.message })
  }

  res.status(500).json({ message: 'Internal server error' })
}
