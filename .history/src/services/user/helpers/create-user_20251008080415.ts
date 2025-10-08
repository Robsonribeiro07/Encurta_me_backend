import { HttpError } from '../../../controllers/erros/http-erros'
import { type IUserSchema, UserModel } from '../../../models/user/user-schema'
import { ValidateUser } from './validade'
import { ZodError } from 'zod'

export async function CreateUserService({ email, id }: IUserSchema) {
  if (!email || !id) throw new HttpError(400, 'Email and ID are required')

  try {
    const userData = ValidateUser.parse({ email })
    if (!userData) throw new HttpError(400, 'Invalid user data')
    const exists = await UserModel.findOne({ email: userData.email }).exec()
    if (exists) throw new HttpError(401, 'Email already exists')

    const newUser = await UserModel.create({ email: userData.email, id })

    return newUser.toObject()
  } catch (error: any) {
    if (error instanceof HttpError) throw error

    if (error instanceof ZodError) {
      throw new HttpError(400, error.issues.map((e) => e.message).join(', '))
    }
  }

  throw new HttpError(500, 'Internal server error')
}
