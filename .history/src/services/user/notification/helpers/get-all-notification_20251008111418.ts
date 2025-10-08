import { ZodError } from 'zod'
import { NotificationModel } from '../../../../models/user/notification-schema'
import {
  BadRequestError,
  NotFoundError,
  ZodErrorRequest,
} from '../../../../controllers/erros/http-erros'

export interface GetAllNotificationParams {
  userId?: string
  page?: number
  limit?: number
  filter?: 'info' | 'success' | 'warning' | 'error' | 'all' | 'read' | 'unread'
}

export async function getAllNotificationHelper({
  userId,
  page = 1,
  limit = 4,
  filter,
}: GetAllNotificationParams) {
  try {
    const findQuery = filter && filter === 'all' ? { type: filter, userId } : { userId }

    const notification = await NotificationModel.find(findQuery)
      .skip((page - 1) * limit)
      .limit(limit)
      .lean()
      .exec()

      .lean()
      .exec()

    const notificationWithoutLimit = await NotificationModel.find(findQuery).lean().exec()

    console.log(notification)
    return notification
  } catch (error: any) {
    if (error instanceof BadRequestError) throw new BadRequestError(error.message)
    if (error instanceof NotFoundError) throw new NotFoundError(error.message)
    if (error instanceof ZodError) throw new ZodErrorRequest(error)
  }
}
