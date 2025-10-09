import {
  createNotificationHelper,
  type CreateNotificationParams,
} from './helpers/create-notifcation'
import {
  getAllNotificationHelper,
  type GetAllNotificationParams,
} from './helpers/get-all-notification'
import {
  markAsReadNotificationHelper,
  type MarkAsReadNotificationParams,
} from './helpers/mark-as-read'

export class NotificationService {
  async createNotification(params: CreateNotificationParams) {
    return await createNotificationHelper(params)
  }
  async getAllNotifications(params: GetAllNotificationParams) {
    return await getAllNotificationHelper(params)
  }
  async markNotificationsAsRead(params: MarkAsReadNotificationParams) {
    return await markAsReadNotificationHelper(params)
  }
}
