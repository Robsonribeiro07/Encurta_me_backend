import z, { ZodError } from 'zod'
import { NotificationModel, type INotification } from '../../../../models/user/notification-schema'
import {
  BadRequestError,
  NotFoundError,
  ZodErrorRequest,
} from '../../../../controllers/erros/http-erros'
import { FindUserServiceHelper } from '../../helpers/find-user'
import { ValidCreateNotirficationParams } from '../../../../schemas/user/notification-schema'

export interface CreateNotificationParams {
  userId?: string
  message?: string
  type?: 'info' | 'success' | 'warning' | 'error'
  title?: string
  link?: string
}

export async function createNotificationHelper({
  userId,
  message,
  type = 'info',
  title,
  link,
}: CreateNotificationParams) {
  try {
    ValidCreateNotirficationParams.parse({ userId, message, type, title, link })

    await FindUserServiceHelper({ id: userId })

    const newNotification = await NotificationModel.create({
      userId,
      message,
      type,
      title,
      link,
      read: false,
    })

    await newNotification.save()

    return newNotification.toObject()
  } catch (error: any) {
    if (error instanceof BadRequestError) throw new BadRequestError(error.message)
    if (error instanceof NotFoundError) throw new NotFoundError(error.message)
    if (error instanceof ZodError) throw new ZodErrorRequest(error)
  }
}
