import type { IUserSchema } from '../../models/user-schema'
import { CreateUserService } from './helpers/create-user'

export class UserService {
  async createUser({ email }: IUserSchema) {
    return await CreateUserService({ email })
  }
  async createUserWithClerkWebhook({ email }: IUserSchema) {
    return await CreateUserService({ email })
  }
}
