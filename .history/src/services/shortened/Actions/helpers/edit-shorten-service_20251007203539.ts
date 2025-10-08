import z from 'zod'
import { BadRequestError } from '../../../../controllers/erros/http-erros'
import { ShortenedUrlModel } from '../../../../models/shortened_urls-schema'

export const ValidadeEditShorten = z.object({
  shortenId: z.string().min(1, 'shortenId is required'),
  newData: z
    .object({
      originalUrl: z.url().optional(),
      shortenedUrl: z.string().min(3).optional(),
      expiresAt: z.string().optional(),
      status: z.enum(['active', 'inactive', 'pending', 'expired']).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field must be provided in newData',
    }),
})
export interface IEditShortenParamsBody {
  shortenId?: string
  newData?: {
    originalUrl?: string
    shortenedUrl?: string
    expiresAt?: Date
    status?: 'active' | 'inactive' | 'pending' | 'expired'
  }
}
export interface IEditShortenParams {
  userId?: string
}

export async function EditShortenService({
  shortenId,
  userId,
  newData,
}: IEditShortenParamsBody & IEditShortenParams) {
  // Implementation for editing a shortened URL
  // This is a placeholder implementation
  if (!shortenId || !userId || !newData) throw new BadRequestError('Todos campos sao necessarios')

  try {
    ValidadeEditShorten.parse({ shortenId, newData })

    const shortenUrl = await ShortenedUrlModel.findOneAndUpdate(
      { id: shortenId, userId },
      { $set: newData },
      { new: true, runValidators: true },
    ).exec()
    if (!shortenUrl) throw new BadRequestError('Shortened URL not found')

    await shortenUrl.save()

    return shortenUrl.toObject()
  } catch (error: any) {
    if (error instanceof BadRequestError) throw new BadRequestError(error.message)

    if (error.name === 'ZodError')
      throw new BadRequestError(error.issues.map((e: any) => e.message).join(', '))

    throw new BadRequestError('Failed to edit shortened URL')
  }
}
