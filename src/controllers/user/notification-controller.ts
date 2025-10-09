import {
  Body,
  Controller,
  Post,
  Route,
  Tags,
  Request,
  SuccessResponse,
  Response,
  Get,
  Query,
  Patch,
} from 'tsoa'
import { NotificationService } from '../../services/user/notification/notification-service'
import type { CreateNotificationParams } from '../../services/user/notification/helpers/create-notifcation'
import type { AuthenticatedRequest } from '../../middleware/auth-middlaware'
import type { IGetallNotificationResult } from '../../services/user/notification/helpers/get-all-notification'
import type { markNotificationsAsReadDTO } from '../../routes/DTOS/user/mark-as-read-dto'
import type { INotification } from '../../models/user/notification-schema'

@Route('user/notifications')
@Tags('Users')
export class NotificationServiceController extends Controller {
  private NotificationService: NotificationService = new NotificationService()

  @Post('/create')
  @SuccessResponse('201', 'Created')
  public async createNotification(
    @Body() body: CreateNotificationParams,
    @Request() req: Omit<AuthenticatedRequest, 'Request'>,
  ) {
    this.setStatus(201)
    return await this.NotificationService.createNotification({
      ...body,
      userId: req.userId!,
    })
  }
  @Get('/all')
  public async getAllNotifications(
    @Request() req: AuthenticatedRequest,
    @Query() page: number,
    @Query() limit: number,
    @Query() filter: 'info' | 'success' | 'warning' | 'error' | 'all' | 'read' | 'unread',
  ): Promise<IGetallNotificationResult | undefined> {
    return await this.NotificationService.getAllNotifications({
      userId: req.userId!,
      page,
      limit,
      filter,
    })
  }
  @Patch('/mark-as-read')
  public async markNotificationsAsRead(
    @Request() req: AuthenticatedRequest,
    @Body() body: markNotificationsAsReadDTO,
  ): Promise<INotification | null | undefined> {
    return await this.NotificationService.markNotificationsAsRead({
      notificationId: body.notificationId!,
      userId: req.userId!,
    })
  }
}
