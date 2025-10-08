import { HttpError } from '../../../controllers/erros/http-erros'
import { type IUserSchema, UserModel } from '../../../models/user-schema'

export async function CreateUserService({ email }: IUserSchema) {
  if (!email) return new Error('Email is required')

  try {
    const exists = await UserModel.findOne({ email })
    if (exists) throw new HttpError(400, 'User already exists')

    const newUser = await UserModel.create({ email })
    return newUser.toObject()
  } catch (error) {
    throw new Error('Error creating user')
  }
}
