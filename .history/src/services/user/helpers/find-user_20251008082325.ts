import { BadRequestError, HttpError, NotFoundError } from '../../../controllers/erros/http-erros'
import { UserModel, type IUserSchema } from '../../../models/user/user-schema'

export async function FindUserServiceHelper({ id }: Omit<IUserSchema, 'email'>) {
  if (!id) throw new BadRequestError('ID is required')

  const userData = await UserModel.findOne({ id }).exec()

  if (!userData) {
    throw new NotFoundError('User not found')
  }

  return userData.toObject()
}
