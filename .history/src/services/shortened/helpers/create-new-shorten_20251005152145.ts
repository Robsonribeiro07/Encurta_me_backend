import { BadRequestError } from '../../../controllers/erros/http-erros'
import { ShortenedUrlModel } from '../../../models/shortened_urls-schema'
import { UserModel } from '../../../models/user-schema'

interface ICreateNewShortenParams {
  url: string
  id: string
}
export async function createNewShortenHelper({ url, id }: ICreateNewShortenParams) {
  if (!url || !id) throw new BadRequestError('Url and Id are required')

  try {
    const user = await UserModel.findOne({ id }).exec()
    if (!user) throw new BadRequestError('User not found')

    const shorttenUrl = await ShortenedUrlModel.create({
      originalUrl: url,
      shortenedUrl: Math.random().toString(36).substring(2, 8),
      userId: user._id,
      id: Math.random().toString(36).substring(2, 10),
    })

    return shorttenUrl.toObject()
  } catch (error) {
    throw new BadRequestError('Error creating shortened URL')
  }
}
