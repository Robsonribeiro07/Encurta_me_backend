import { createNotificationHelper } from './helpers/create-notifcation'

export interface CreateNotificationParams {
  userId: string
  message: string
  type?: 'info' | 'success' | 'warning' | 'error'
  title?: string
  link?: string
}

export class NotificationService {
  async createNotification(params: CreateNotificationParams) {
    return createNotificationHelper(params)
  }
}
