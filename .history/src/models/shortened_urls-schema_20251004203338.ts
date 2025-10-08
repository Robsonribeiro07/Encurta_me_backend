import { model, Schema } from 'mongoose'
interface IShortenedUrlSchema {
  id: string
  originalUrl: string
  shortenedUrl: string
  userId: string
  clicks: number
}

const ShortenedUrlSchema = new Schema<IShortenedUrlSchema>(
  {
    id: { type: String, required: true, unique: true },
    originalUrl: { type: String, required: true },
    shortenedUrl: { type: String, required: true, unique: true },
    userId: { type: String, required: true },
    clicks: { type: Number, default: 0 },
  },
  { timestamps: true },
)

export const ShortenedUrlModel = model<IShortenedUrlSchema>('ShortenedUrls', ShortenedUrlSchema)
