import express from 'express'
import env from 'node-env-file'
env('.env')
import cors from 'cors'
import swaggerUi from 'swagger-ui-express'
import swaggerDocument from '../swagger.json'

const app = express()

// Middlewares
app.use(cors())
app.use(express.json())

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
  customSiteTitle: 'Encurta Me API Documentation',
  customCss: '.swagger-ui .topbar { display: none }'
}))

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'API Encurta Me funcionando!',
    timestamp: new Date().toISOString(),
    documentation: '/api-docs'
  })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`)
  console.log(`📚 Documentação disponível em: http://localhost:${PORT}/api-docs`)
})
