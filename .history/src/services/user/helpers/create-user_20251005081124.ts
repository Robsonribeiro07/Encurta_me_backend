import { HttpError } from '../../../controllers/erros/http-erros'
import { type IUserSchema, UserModel } from '../../../models/user-schema'
import { ValidateUser } from './vaidate-use'

export async function CreateUserService({ email }: IUserSchema) {
  if (!email) throw new HttpError(400, 'Email is required')

  try {
    const userData = ValidateUser.parse({ email })
    const exists = await UserModel.findOne({ email: userData.email }).exec()
    if (exists) throw new HttpError(400, 'Email already exists')

    const newUser = await UserModel.create({ email: userData.email })

    return newUser.toObject()
  } catch (error: any) {
    if (error instanceof HttpError) throw error

    console.error('Internal error creating user:', error)
    throw new HttpError(500, 'Internal server error')
  }
}
