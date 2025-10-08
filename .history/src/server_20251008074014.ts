import express from 'express'
import dotenv from 'dotenv'
import SwaggerSpec from './routes/swagger/swagger.json'
import SwaggerUi from 'swagger-ui-express'
import cors from 'cors'
import { RegisterRoutes } from './routes/routes'
import connectDb from './config/mongodb'
import { errorHandler } from './middleware/error-handler'
import { authMiddleware } from './middleware/auth-middlaware'
import { RedirectController } from './controllers/redirect-controller'

dotenv.config()

const app = express()
app.use(
  cors({
    origin: '*',
    allowedHeaders: ['Content-Type', 'Authorization', 'Svix-Signature'],
  }),
)
app.use(express.json())

app.use('/api/docs', SwaggerUi.serve, SwaggerUi.setup(SwaggerSpec))

const publicRouter = express.Router()
publicRouter.get('/:shortnedURL', (req, res, next) =>
  RedirectController.prototype.redirect(req.params.shortnedURL),
)
app.use('/', publicRouter)
const apiRoute = express.Router()

apiRoute.use(authMiddleware)

RegisterRoutes(apiRoute)

app.use('/api', apiRoute)

app.use(errorHandler)

await connectDb()
app.listen(process.env.PORT, () => {
  console.log('✅ Server running on port', process.env.PORT)
  console.log('📘 Docs disponíveis em /docs')
})
