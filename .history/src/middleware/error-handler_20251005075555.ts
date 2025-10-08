import type { NextFunction, Request, Response } from 'express'
import { HttpError } from '../controllers/erros/http-erros'

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  console.log('Error caught by global handler:', err.message)

  // Se for HttpError customizado
  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message,
      statusCode: err.statusCode,
      timestamp: new Date().toISOString()
    })
  }

  // Erro de validação do MongoDB (email duplicado)
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      error: 'Email já existe',
      statusCode: 409,
      timestamp: new Date().toISOString()
    })
  }

  // Erro de validação do Mongoose
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      error: 'Dados inválidos',
      details: err.message,
      statusCode: 400,
      timestamp: new Date().toISOString()
    })
  }

  // Erro genérico
  console.error('Unhandled error:', err)
  return res.status(500).json({
    success: false,
    error: 'Erro interno do servidor',
    statusCode: 500,
    timestamp: new Date().toISOString()
  })
}
