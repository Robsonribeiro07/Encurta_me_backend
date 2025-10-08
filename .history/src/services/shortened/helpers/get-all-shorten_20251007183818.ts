import { BadRequestError } from '../../../controllers/erros/http-erros'
import { ShortenedUrlModel, type IShortenedUrlSchema } from '../../../models/shortened_urls-schema'

export interface IGetAllShortenProps {
  userId: string
  page?: number
  limit?: number
  filter?: 'all' | 'active' | 'inactive' | 'pending' | 'expired'
}

export interface IGetAllShortenResult {
  shortenedUrls: IShortenedUrlSchema[]
  totalPages: number
  currentPage: number
  totalItems: number
  totalClicks: number
}
export async function GetAllShortenHelper({
  userId,
  page = 1,
  limit = 10,
}: IGetAllShortenProps): Promise<IGetAllShortenResult> {
  if (!userId) throw new BadRequestError('User ID is required')

  try {
    const shortenedUrlsWithoutLimit = await ShortenedUrlModel.find({ userId })

    const shortenedUrls = await ShortenedUrlModel.find({ userId })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean()

    const total = await ShortenedUrlModel.countDocuments({ userId })

    const totalPages = Math.ceil(total / limit)
    const totalClicks = shortenedUrlsWithoutLimit.reduce((acc, url) => acc + url.clicks, 0)

    return {
      shortenedUrls,
      totalPages,
      currentPage: page,
      totalItems: total,
      totalClicks,
    }
  } catch (error) {
    if (error instanceof BadRequestError) throw error
    throw new BadRequestError('Error fetching shortened URLs')
  }
}
