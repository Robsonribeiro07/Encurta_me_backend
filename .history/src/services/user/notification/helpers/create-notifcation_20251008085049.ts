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
  message?: string
  type?: 'info' | 'success' | 'warning' | 'error'
  title?: string
  link?: string
}
const ValidCreateNotirficationParams = z
  .object({
    userId: z.string().min(1, 'userId is required'),
    message: z.string().min(1, 'message is required'),
    type: z.enum(['info', 'success', 'warning', 'error']).optional(),
    title: z.string().min(2, 'title must be at least 2 characters'),
    link: z.string().url().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field must be provided',
  })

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
    switch (error) {
      case error instanceof NotFoundError:
        throw new NotFoundError(error.message)
      case error instanceof BadRequestError:
        throw new BadRequestError(error.message)
      case error instanceof ZodErrorRequest:
        throw new BadRequestError(error.issues.map((e: any) => e.message).join(', '))
      default:
        throw new BadRequestError('Failed to create notification')
    }
  }
}
