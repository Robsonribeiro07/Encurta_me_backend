import { Body, Controller, Post, Route, Tags } from 'tsoa'
import { UserService } from '../../services/user/user-service'
import type { IUserSchema } from '../../models/user-schema'
import type { ClerkWebhookPayload } from './models/user-create-with-webook'
import { uuid, uuidv4 } from 'zod'

@Route('user')
@Tags('Users')
export class UserController extends Controller {
  private userService: UserService = new UserService()

  @Post('/create')
  public async createUser(@Body() body: IUserSchema) {
    this.setStatus(201)
    return await this.userService.createUser({
      email: body.email,
      id: uuidv4(),
    })
  }
  @Post('/create-with-clerk-webhook')
  public async createUserWithClerkWebhook(@Body() body: ClerkWebhookPayload) {
    console.log(body.data.email_addresses)
    this.setStatus(201)
    return await this.userService.createUserWithClerkWebhook({
      email: body.data.email_addresses?.[0]?.email_address!,
    })
  }
}
