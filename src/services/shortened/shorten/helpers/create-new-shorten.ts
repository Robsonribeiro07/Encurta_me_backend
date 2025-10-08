import { BadRequestError } from '../../../../controllers/erros/http-erros'
import { ShortenedUrlModel } from '../../../../models/shortened_urls-schema'
import { UserModel } from '../../../../models/user/user-schema'
import { v4 as uuidv4 } from 'uuid'
import { isValidSlug } from '../../../../utils/valid-slug'

export interface ICreateNewShortenParams {
  originalUrl?: string
  userId?: string
  customUrl?: string
  expiresAt?: string
}

export type ShortenedUrlOutput = {
  id: string
  originalUrl: string
  shortenedUrl: string
  userId: string
  clicks: number
}

export async function createNewShortenHelper({
  originalUrl,
  customUrl,
  userId,
  expiresAt,
}: ICreateNewShortenParams): Promise<ShortenedUrlOutput> {
  if (!originalUrl || !userId) throw new BadRequestError('URL and User ID are required')

  if (customUrl && !isValidSlug(customUrl))
    throw new BadRequestError(
      'Custom URL is not valid. It should contain only letters, numbers, hyphens, and underscores.',
    )

  const existingShortUrl = await ShortenedUrlModel.findOne({
    shortenedUrl: customUrl,
  }).exec()

  if (existingShortUrl) throw new BadRequestError('Custom URL already in use')
  try {
    const user = await UserModel.findOne({ id: userId }).exec()
    if (!user) throw new BadRequestError('User not found')

    const slug = Math.random().toString(36).substring(2, 8)
    const id = uuidv4()

    const shortenedUrlDoc = await ShortenedUrlModel.create({
      id,
      originalUrl,
      shortenedUrl: customUrl || slug,
      userId: user.id,
      clicks: 0,
      expiresAt: expiresAt ? new Date(expiresAt) : undefined,
    })

    return shortenedUrlDoc.toObject()
  } catch (error) {
    if (error instanceof BadRequestError) throw error
    throw new BadRequestError('Error creating shortened URL')
  }
}
