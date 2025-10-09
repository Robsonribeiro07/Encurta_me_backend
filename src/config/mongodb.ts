import mongoose from 'mongoose'

async function connectDb() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI não definido')
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      tls: true, // garante conexão segura
      serverSelectionTimeoutMS: 5000, // timeout rápido
    })
    console.log('Conectado ao MongoDB com sucesso')
  } catch (err) {
    console.error('Erro ao conectar no MongoDB', err)
    throw err
  }
}

export default connectDb
