import { HttpError } from '../../../controllers/erros/http-erros'
import { type IUserSchema, UserModel } from '../../../models/user-schema'

export async function CreateUserService({ email }: IUserSchema) {
  if (!email) throw new HttpError(400, 'Email is required')

  try {
    const exists = await UserModel.findOne({ email })
    if (exists) throw new HttpError(400, 'Email already exists')

    const newUser = await UserModel.create({ email })
    return newUser.toObject()
  } catch (error: any) {
    // Erro esperado já é HttpError → repassa
    if (error instanceof HttpError) throw error

    // Erro inesperado → log e retorna 500
    console.error('Internal error creating user:', error)
    throw new HttpError(500, 'Internal server error')
  }
}
