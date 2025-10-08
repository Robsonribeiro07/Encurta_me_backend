import express from 'express'
import dotenv from 'dotenv'
import SwaggerSpec from './routes/swagger/swagger.json'
import SwaggerUi from 'swagger-ui-express'
import cors from 'cors'
import { RegisterRoutes } from './routes/routes'
import connectDb from './config/mongodb'
import { errorHandler } from './middleware/error-handler'
import RedirectRouter from './redirect'
import { authMiddleware } from './middleware/auth-middlaware'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

// 👉 Rotas públicas primeiro
app.use('/', RedirectRouter)
app.use('/docs', SwaggerUi.serve, SwaggerUi.setup(SwaggerSpec))

// 👉 Define um router para as rotas autenticadas
const apiRoute = express.Router()

// Middleware de autenticação apenas nas rotas /api/**
apiRoute.use(authMiddleware)

// Registra as rotas do tsoa
RegisterRoutes(apiRoute)

// Usa o grupo de rotas /api
app.use('/api', apiRoute)

// Handler de erro global
app.use(errorHandler)

// Conexão e start do servidor
await connectDb()
app.listen(process.env.PORT, () => {
  console.log('✅ Server running on port', process.env.PORT)
  console.log('📘 Docs disponíveis em /docs')
})
