import {
  createNotificationHelper,
  type CreateNotificationParams,
} from './helpers/create-notifcation'

export class NotificationService {
  async createNotification(params: CreateNotificationParams) {
    return await createNotificationHelper(params)
  }
}
