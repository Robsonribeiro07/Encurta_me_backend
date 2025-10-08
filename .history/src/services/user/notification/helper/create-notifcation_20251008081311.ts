import z from 'zod'
import { NotificationModel, type INotification } from '../../../../models/user/notification-schema'

interface CreateNotificationParams {
  userId: string
  message: string
  type?: 'info' | 'success' | 'warning' | 'error'
  title?: string
  link?: string
}
const ValidCreateNotirficationParams = z.object({
  userId: z.string().min(1, 'userId is required'),
  message: z.string().min(1, 'message is required'),
  type: z.enum(['info', 'success', 'warning', 'error']).optional(),
  title: z.string().optional(),
  link: z.string().url().optional(),
})

export async function createNotification({
  userId,
  message,
  type = 'info',
  title,
  link,
}: CreateNotificationParams): Promise<INotification> {
  const notification = new NotificationModel({
    userId,
    message,
    type,
    title,
    link,
    read: false,
    createdAt: new Date(),
  })

  await notification.save()
  return notification
}
