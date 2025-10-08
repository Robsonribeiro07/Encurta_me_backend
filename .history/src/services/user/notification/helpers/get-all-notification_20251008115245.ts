import { ZodError } from 'zod'
import { NotificationModel, type INotification } from '../../../../models/user/notification-schema'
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
export interface IGetallNotificationResult {
  notifications: INotification[]
  totalPages: number
  currentPage: number
  totalItems: number
}

export async function getAllNotificationHelper({
  userId,
  page = 1,
  limit = 4,
  filter,
}: GetAllNotificationParams) {
  try {
    console.log(filter)
    const findQuery =
      filter && filter !== 'all'
        ? filter === 'read' || filter === 'unread'
          ? { read: filter === 'read' ? true : false, userId }
          : { type: filter, userId }
        : { userId }

    const notifications = await NotificationModel.find(findQuery)
      .skip((page - 1) * limit)
      .limit(limit)
      .lean()
      .exec()

    const total = await NotificationModel.countDocuments(findQuery)

    const totalPages = Math.ceil(total / limit)

    return {
      notifications,
      totalPages,
      currentPage: page,
      totalItems: total,
    }
  } catch (error: any) {
    if (error instanceof BadRequestError) throw new BadRequestError(error.message)
    if (error instanceof NotFoundError) throw new NotFoundError(error.message)
    if (error instanceof ZodError) throw new ZodErrorRequest(error)
  }
}
