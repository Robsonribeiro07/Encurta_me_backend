import z from 'zod'
import { BadRequestError } from '../../../../controllers/erros/http-erros'
import { ShortenedUrlModel } from '../../../../models/shortened_urls-schema'
import { Example } from 'tsoa'

export class EditShortenNewData {
  @Example('https://example.com')
  originalUrl?: string

  @Example('abc123')
  shortenedUrl?: string

  @Example('2025-12-31T23:59:59.000Z')
  expiresAt?: Date

  @Example('active')
  status?: string
}

export class EditShortenParamsBody {
  @Example('123e4567-e89b-12d3-a456-426614174000')
  shortenId?: string

  @Example({
    originalUrl: 'https://example.com',
    shortenedUrl: 'abc123',
    expiresAt: '2025-12-31T23:59:59.000Z',
    status: 'active',
  })
  newData?: EditShortenNewData
}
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
export interface IEditShortenParams {
  userId?: string
}

export async function EditShortenService({
  shortenId,
  userId,
  newData,
}: IEditShortenParamsBody & IEditShortenParams) {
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
