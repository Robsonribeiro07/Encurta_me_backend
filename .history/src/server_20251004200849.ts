import express from 'express'
import dotenv from 'dotenv'
import SwaggerSpec from './routes/swagger/swagger.json'
import SwaggerUi from 'swagger-ui-express'
dotenv.config()
import cors from 'cors'
import { RegisterRoutes } from './routes/routes'
const app = express()
app.use(cors())

const apiRoute = express.Router()
RegisterRoutes(apiRoute)

app.use('/api', apiRoute)
app.use('/docs', SwaggerUi.serve, SwaggerUi.setup(SwaggerSpec))

app.listen(process.env.PORT, () => {
  console.log('Server running on port', process.env.PORT)
  console.log('docs disponivel em /docsa', process.env.PORT)
})
