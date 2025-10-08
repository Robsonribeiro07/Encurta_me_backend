import type { AuthenticatedRequest } from '../../../middleware/auth-middlaware'
import {
  createNotificationHelper,
  type CreateNotificationParams,
} from './helpers/create-notifcation'
import {
  getAllNotificationHelper,
  type GetAllNotificationParams,
} from './helpers/get-all-notification'

export class NotificationService {
  async createNotification(params: CreateNotificationParams & AuthenticatedRequest) {
    return await createNotificationHelper(params)
  }
  async getAllNotifications(params: GetAllNotificationParams) {
    return await getAllNotificationHelper(params)
  }
}
