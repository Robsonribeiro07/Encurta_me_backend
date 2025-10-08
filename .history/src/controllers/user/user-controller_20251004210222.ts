import { Body, Controller, Post, Route, Tags } from 'tsoa'
import { UserService } from '../../services/user/user-service'
import type { IUserSchema } from '../../models/user-schema'

@Route('user')
@Tags('Users')
export class UserController extends Controller {
  private userService: UserService = new UserService()

  @Post()
  public async createUser(@Body() body: IUserSchema) {
    try {
      const user = await this.userService.createUser(body)
      this.setStatus(201) // Created
      return user
    } catch (error) {
      this.setStatus(500) // Internal Server Error
      return { error: 'Failed to create user' }
    }
  }
}
