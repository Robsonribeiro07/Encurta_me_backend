import { HttpError } from '../../../controllers/erros/http-erros'
import { type IUserSchema, UserModel } from '../../../models/user/user-schema'
import { ValidateUser } from './validade'
import { ZodError } from 'zod'

export async function FindUserServiceHelper({ id }: IUserSchema) {
  if (!id) throw new HttpError(400, 'Email and ID are required')

  try {
    const userData = await UserModel.findOne({ id }).exec()
    return userData?.toObject()
  } catch (error: any) {
    if (error instanceof HttpError) throw error

    if (error instanceof ZodError) {
      throw new HttpError(400, error.issues.map((e) => e.message).join(', '))
    }
  }

  throw new HttpError(500, 'Internal server error')
}
