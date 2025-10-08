import { Schema, model, Document } from 'mongoose'

export enum NotificationType {
  INFO = 'info',
  SUCCESS = 'success',
  WARNING = 'warning',
  ERROR = 'error',
}

export interface INotification {
  userId: string
  type: 'info' | 'success' | 'warning' | 'error' | 'all' | 'read' | 'unread'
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
