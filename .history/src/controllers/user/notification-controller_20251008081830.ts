import { Body, Controller, Post, Route, Tags, Request, SuccessResponse, Response } from 'tsoa'
import {
  NotificationService,
  type CreateNotificationParams,
} from '../../services/user/notification/notification-service'

@Route('user/notification')
@Tags('Users')
export class NotificationServiceController extends Controller {
  private NotificationService: NotificationService = new NotificationService()

  @Post('/create')
  @SuccessResponse('201', 'Created')
  public async createUser(@Body() body: CreateNotificationParams) {
    this.setStatus(201)
    return await this.NotificationService.createNotification(body)
  }
}
