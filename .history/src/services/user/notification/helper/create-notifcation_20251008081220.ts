import { NotificationModel, type INotification } from '../../../../models/user/notification-schema'

interface CreateNotificationParams {
  userId: string
  message: string
  type?: 'info' | 'success' | 'warning' | 'error'
  title?: string
  link?: string
}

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
