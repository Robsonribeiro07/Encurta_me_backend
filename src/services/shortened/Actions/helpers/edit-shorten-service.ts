import z from 'zod'
import { BadRequestError } from '../../../../controllers/erros/http-erros'
import { ShortenedUrlModel } from '../../../../models/shortened_urls-schema'

export class IShortenEditableFields {
  originalUrl?: string
  shortenedUrl?: string
  expiresAt?: Date
  status?: string
}

export class IEditShortenParamsBody {
  newData?: IShortenEditableFields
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
  userId,
  newData,
}: IEditShortenParamsBody & IEditShortenParams) {
  try {
    if (!newData?.shortenedUrl) {
      throw new BadRequestError('shortenedUrl is required')
    }

    const shorten = await ShortenedUrlModel.findOne({
      originalUrl: newData.originalUrl,
      userId,
    }).exec()

    if (!shorten) throw new BadRequestError('Shortened URL not found')

    ValidadeEditShorten.parse({
      shortenId: shorten._id.toString(),
      newData,
    })

    if (newData && newData.expiresAt === undefined) {
      delete newData.expiresAt
    }

    console.log(newData)

    const updated = await ShortenedUrlModel.findByIdAndUpdate(
      shorten._id,
      { $set: newData },
      { new: true, runValidators: true },
    ).exec()

    if (!updated) throw new BadRequestError('Failed to update shortened URL')

    return updated.toObject()
  } catch (error: any) {
    if (error instanceof BadRequestError) throw new BadRequestError(error.message)

    if (error.name === 'ZodError') {
      throw new BadRequestError(error.issues.map((e: any) => e.message).join(', '))
    }

    throw new BadRequestError('Failed to edit shortened URL')
  }
}
