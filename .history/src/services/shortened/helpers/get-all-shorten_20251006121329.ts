import { BadRequestError } from '../../../controllers/erros/http-erros'
import { ShortenedUrlModel, type IShortenedUrlSchema } from '../../../models/shortened_urls-schema'

interface IGetAllShortenProps {
  userId: string
}

export async function GetAllShortenHelper({
  userId,
}: IGetAllShortenProps): Promise<IShortenedUrlSchema[]> {
  if (!userId) throw new BadRequestError('User ID is required')

  try {
    // .lean() retorna objetos JS puros, não Document do Mongoose
    const shortenedUrls = await ShortenedUrlModel.find({ userId }).lean()
    return shortenedUrls
  } catch (error) {
    if (error instanceof BadRequestError) throw error
    throw new BadRequestError('Error fetching shortened URLs')
  }
}
