import { Body, Controller, Post, Route, Tags, Request, SuccessResponse, Response, Get } from 'tsoa'
import { NotificationService } from '../../services/user/notification/notification-service'
import type { CreateNotificationParams } from '../../services/user/notification/helpers/create-notifcation'
import type { AuthenticatedRequest } from '../../middleware/auth-middlaware'
import type { INotification } from '../../models/user/notification-schema'

@Route('user/notifications')
@Tags('Users')
export class NotificationServiceController extends Controller {
  private NotificationService: NotificationService = new NotificationService()

  @Post('/create')
  @SuccessResponse('201', 'Created')
  public async createNotification(@Body() body: CreateNotificationParams) {
    this.setStatus(201)
    return await this.NotificationService.createNotification(body)
  }
  @Get('/all')
  public async getAllNotifications(
    @Request() req: AuthenticatedRequest,
  ): Promise<INotification[] | undefined> {
    console.log('UserID:', req.userId)
    const userId = req.userId!
    return await this.NotificationService.getAllNotifications({ userId })
  }
}
