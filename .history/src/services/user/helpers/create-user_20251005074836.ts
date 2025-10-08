import { ValidateError } from 'tsoa'
import { HttpError } from '../../../controllers/erros/http-erros'
import { type IUserSchema, UserModel } from '../../../models/user-schema'

export async function CreateUserService({ email }: IUserSchema) {
  if (!email) throw new Error('Email is required')

  try {
    const exists = await UserModel.findOne({ email })
    if (exists) throw new ValidateError({ email: { message: 'Email already exists' } }, '')

    const newUser = await UserModel.create({ email })
    return newUser.toObject()
  } catch (error) {
    if (error instanceof HttpError) throw error
    throw new Error('Internal server error')
  }
}
