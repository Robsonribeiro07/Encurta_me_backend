import z, { ZodError } from 'zod'
import { NotificationModel, type INotification } from '../../../../models/user/notification-schema'
import {
  BadRequestError,
  NotFoundError,
  ZodErrorRequest,
} from '../../../../controllers/erros/http-erros'
import { FindUserServiceHelper } from '../../helpers/find-user'

export interface CreateNotificationParams {
  userId?: string
}

export async function createNotificationHelper({ userId }: CreateNotificationParams) {
  try {
    const notification = await NotificationModel.find({ userId }).lean().exec()

    return notification
  } catch (error: any) {
    if (error instanceof BadRequestError) throw new BadRequestError(error.message)
    if (error instanceof NotFoundError) throw new NotFoundError(error.message)
    if (error instanceof ZodError) throw new ZodErrorRequest(error)
  }
}
