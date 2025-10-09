import { Schema, model } from 'mongoose'
import type { NotificationType } from '../../schemas/user/notification-schema'

export interface INotification {
  userId: string
  type: NotificationType
  title?: string
  message: string
  read: boolean
  createdAt: Date
  link?: string
}

const NotificationSchema = new Schema<INotification>(
  {
    userId: { type: String, required: true, index: true },
    type: { type: String, enum: ['info', 'success', 'warning', 'error'], default: 'info' },
    title: { type: String },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
    link: { type: String },
  },
  {
    timestamps: false,
  },
)

export const NotificationModel = model<INotification>('Notification', NotificationSchema)
