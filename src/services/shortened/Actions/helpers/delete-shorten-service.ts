import z from 'zod'
import { BadRequestError } from '../../../../controllers/erros/http-erros'
import { ShortenedUrlModel } from '../../../../models/shortened_urls-schema'

export interface IDeleteShorten {
  shortenedIuid: string
  shortenedUrl?: string
}

export const ValidadeEditShorten = z.object({
  shortenedIuid: z.string().min(1, 'shortenedIuid is required'),
})
export interface IEditShortenParams {
  userId?: string
}

export async function DeleteShortenService({
  userId,
  shortenedIuid,
}: IDeleteShorten & IEditShortenParams) {
  try {
    if (!shortenedIuid) {
      throw new BadRequestError('shortenedUrl is required')
    }

    if (!shortenedIuid) throw new BadRequestError('ShortenedIuid is required')

    ValidadeEditShorten.parse({
      shortenedIuid: shortenedIuid.toString(),
    })

    const deleted = await ShortenedUrlModel.findOneAndDelete({
      id: shortenedIuid,
      userId: userId,
    }).exec()

    if (!deleted) throw new BadRequestError('Failed to delete shortened URL')

    return deleted.toObject()
  } catch (error: any) {
    if (error instanceof BadRequestError) throw new BadRequestError(error.message)

    if (error.name === 'ZodError') {
      throw new BadRequestError(error.issues.map((e: any) => e.message).join(', '))
    }

    throw new BadRequestError('Failed to edit shortened URL')
  }
}
