import { Body, Controller, Post, Route, Tags } from 'tsoa'
import { UserService } from '../../services/user/user-service'
import type { IUserSchema } from '../../models/user-schema'

@Route('user')
@Tags('Users')
export class UserController extends Controller {
  private userService: UserService = new UserService()

  @Post('/create')
  public async createUser(@Body() body: { email: string }) {
    if (!body.email) {
      this.setStatus(400)
      return { error: 'Email is required' }
    }
    try {
      const user = await this.userService.createUser({
        email: body.email,
      })
      this.setStatus(201)
      return user
    } catch (error) {
      this.setStatus(500)
      return { error: 'Failed to create user' }
    }
  }
}
