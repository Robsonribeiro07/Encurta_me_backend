import express from 'express'
import env from 'node-env-file'
env('.env')
import cors from 'cors'
const app = express()
app.use(cors())

app.listen(process.env.PORT, () => {
  console.log('Server running on port', process.env.PORT)
})
