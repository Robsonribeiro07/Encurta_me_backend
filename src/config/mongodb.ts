import mongoose from 'mongoose'

async function connectDb() {
  try {
    mongoose
      .connect(process.env.MONGODB_URI as string, {
        serverSelectionTimeoutMS: 5000,
      })
      .then(() => {
        console.log('Conectado ao MongoDB com sucesso')
      })
  } catch (err) {
    console.error('Erro ao conectar no MongoDB', err)
  }
}
export default connectDb
