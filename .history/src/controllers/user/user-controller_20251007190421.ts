import { Body, Controller, Post, Route, Tags, Request, SuccessResponse, Response } from 'tsoa'
import { UserService } from '../../services/user/user-service'
import type { IUserSchema } from '../../models/user-schema'
import type { ClerkWebhookPayload } from './models/user-create-with-webook'
import type { AuthenticatedRequest } from '../../middleware/auth-middlaware'
import { CommonResponses, UserResponses } from './common/response'

@Route('user')
@Tags('Users')
export class UserController extends Controller {
  private userService: UserService = new UserService()

  @Post('/create')
  @SuccessResponse('201', 'Created')
  @UserResponses.MissingFields()
  @UserResponses.EmailExists()
  @CommonResponses.InternalError()
  public async createUser(@Body() body: IUserSchema, @Request() req: AuthenticatedRequest) {
    this.setStatus(201)
    return await this.userService.createUser({
      email: body.email,
      id: req.userId,
    })
  }
  @Post('/create-with-clerk-webhook')
  @SuccessResponse('201', 'Created')
  public async createUserWithClerkWebhook(@Body() body: ClerkWebhookPayload) {
    this.setStatus(201)
    return await this.userService.createUserWithClerkWebhook({
      email: body.data.email_addresses?.[0]?.email_address!,
      id: body.data.id,
    })
  }
}
