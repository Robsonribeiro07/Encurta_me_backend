import type { IUserSchema } from '../../models/user/user-schema'
import { CreateUserService } from './helpers/create-user'

export class UserService {
  async createUser({ email, id }: IUserSchema) {
    return await CreateUserService({ email, id })
  }
  async createUserWithClerkWebhook({ email, id }: IUserSchema) {
    return await CreateUserService({ email, id })
  }
}
