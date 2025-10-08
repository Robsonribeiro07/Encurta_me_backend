import { model, Schema } from 'mongoose'
export interface IShortenedUrlSchema {
  id: string
  originalUrl: string
  shortenedUrl: string
  userId: string
  clicks: number
  expiresAt?: Date
  status: 'active' | 'inactive' | 'pending' | 'expired'
}

const ShortenedUrlSchema = new Schema<IShortenedUrlSchema>(
  {
    id: { type: String, required: true, unique: true },
    originalUrl: { type: String, required: true },
    shortenedUrl: { type: String, required: true, unique: true },
    userId: { type: String, required: true },
    clicks: { type: Number, default: 0 },
    expiresAt: { type: Date, required: false },
    status: { type: String, enum: ['active', 'inactive', 'pending', 'expired'], default: 'active' },
  },
  { timestamps: true },
)

export const ShortenedUrlModel = model<IShortenedUrlSchema>('ShortenedUrls', ShortenedUrlSchema)
