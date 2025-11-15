import { BadRequestError } from '../../../../controllers/erros/http-erros'
import {
  ShortenedUrlModel,
  type IShortenedUrlSchema,
} from '../../../../models/shortened_urls-schema'

export interface IGetAllShortenProps {
  userId: string
  page?: number
  limit?: number
  filter?: 'all' | 'active' | 'inactive' | 'pending' | 'expired'
  filterInput?: string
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
  filterInput,
  page = 1,
  limit = 10,
  filter = 'all',
}: IGetAllShortenProps): Promise<IGetAllShortenResult> {
  if (!userId) throw new BadRequestError('User ID is required')

  try {
    const filterQuery: any = { userId }

    if (filter && filter !== 'all') filterQuery.status = filter
    if (filterInput && filterInput.trim() !== '') {
      filterQuery.$or = [
        { originalUrl: { $regex: filterInput, $options: 'i' } },
        { shortenedUrl: { $regex: filterInput, $options: 'i' } },
      ]
    }

    const shortenedUrls = await ShortenedUrlModel.find(filterQuery)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean()

    const shortenedUrlsWithoutLimit = await ShortenedUrlModel.find(filterQuery)

    const total = await ShortenedUrlModel.countDocuments(filterQuery)

    const totalPages = Math.ceil(total / limit)
    const totalClicks = shortenedUrlsWithoutLimit.reduce((acc, url) => acc + url.clicks, 0)

    console.log(shortenedUrls, userId)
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
