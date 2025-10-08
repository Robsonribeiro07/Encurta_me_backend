import { BadRequestError } from '../../../controllers/erros/http-erros'
import { ShortenedUrlModel } from '../../../models/shortened_urls-schema'
import { UserModel } from '../../../models/user-schema'
import { v4 as uuidv4 } from 'uuid'

interface ICreateNewShortenParams {
  url: string
  userId: string
}

// Tipo limpo para retornar sem expor Mongoose internals
export type ShortenedUrlOutput = {
  id: string
  originalUrl: string
  shortenedUrl: string
  userId: string
  clicks: number
}

export async function createNewShortenHelper({
  url,
  userId,
}: ICreateNewShortenParams): Promise<ShortenedUrlOutput> {
  if (!url || !userId) throw new BadRequestError('URL and User ID are required')

  try {
    const user = await UserModel.findOne({ id: userId }).exec()
    if (!user) throw new BadRequestError('User not found')

    // Gera slugs aleatórios
    const slug = Math.random().toString(36).substring(2, 8)
    const id = uuidv4()

    const shortenedUrlDoc = await ShortenedUrlModel.create({
      id,
      originalUrl: url,
      shortenedUrl: slug,
      userId: user._id,
      clicks: 0,
    })

    return shortenedUrlDoc.toObject()
  } catch (error) {
    throw new BadRequestError('Error creating shortened URL')
  }
}
