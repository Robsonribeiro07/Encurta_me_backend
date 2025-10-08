interface CreateNotificationParams {
  userId: string
  message: string
  type?: 'info' | 'success' | 'warning' | 'error'
  title?: string
  link?: string
}

export class NotificationService {
  private userId: string
  private message: string
  private type?: 'info' | 'success' | 'warning' | 'error'
  private title?: string
  private link?: string

  constructor({ userId, message, type, title, link }: CreateNotificationParams) {
    this.userId = userId
    this.message = message
    this.type = type
    this.title = title
    this.link = link
  }
}
