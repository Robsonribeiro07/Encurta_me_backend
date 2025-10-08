import { Controller, Route, Tags } from 'tsoa'
import { UserService } from '../../services/user/user-service'

@Route('user')
@Tags('Users')
export class UserController extends Controller {
  private userService: UserService = new UserService()

  this
}
