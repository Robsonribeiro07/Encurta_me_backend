import { ZodError } from 'zod'
import { NotificationModel, type INotification } from '../../../../models/user/notification-schema'
import {
  BadRequestError,
  NotFoundError,
  ZodErrorRequest,
} from '../../../../controllers/erros/http-erros'

export interface MarkAsReadNotificationParams {
  notificationId: string
  userId: string
}
export interface IGetallNotificationResult {
  notifications: INotification
}

export async function markAsReadNotificationHelper({
  notificationId,
  userId,
}: MarkAsReadNotificationParams) {
  if (!notificationId) throw new BadRequestError('notificationId is required')
  try {
    const notifications = await NotificationModel.findOneAndUpdate(
      { _id: notificationId, userId },
      { read: true },
      { new: true },
    )
      .lean()
      .exec()

    return notifications
  } catch (error: any) {
    if (error instanceof BadRequestError) throw new BadRequestError(error.message)
    if (error instanceof NotFoundError) throw new NotFoundError(error.message)
    if (error instanceof ZodError) throw new ZodErrorRequest(error)
  }
}
