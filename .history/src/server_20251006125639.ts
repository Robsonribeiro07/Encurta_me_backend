import express from 'express'
import dotenv from 'dotenv'
import SwaggerSpec from './routes/swagger/swagger.json'
import SwaggerUi from 'swagger-ui-express'
dotenv.config()
import cors from 'cors'
import { RegisterRoutes } from './routes/routes'
import connectDb from './config/mongodb'
import { errorHandler } from './middleware/error-handler'
import RedirectRouter from './redirect'
import { authMiddleware } from './middleware/auth-middlaware'
const app = express()
app.use(cors())
app.use(express.json())

const apiRoute = express.Router()
app.use('/', RedirectRouter)
app.use(authMiddleware)
RegisterRoutes(apiRoute)
app.use('/api', apiRoute)
app.use('/docs', SwaggerUi.serve, SwaggerUi.setup(SwaggerSpec))
app.use(errorHandler)

await connectDb()
app.listen(process.env.PORT, () => {
  console.log('Server running on port', process.env.PORT)
  console.log('docs disponivel em /docs', process.env.PORT)
})
