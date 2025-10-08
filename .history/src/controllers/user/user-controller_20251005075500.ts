import { Body, Controller, Post, Route, Tags } from 'tsoa'
import { UserService } from '../../services/user/user-service'
import type { IUserSchema } from '../../models/user-schema'
import { HttpError } from '../erros/http-erros'

@Route('user')
@Tags('Users')
export class UserController extends Controller {
  private userService: UserService = new UserService()

  @Post('/create')
  public async createUser(@Body() body: IUserSchema) {
    try {
      const user = await this.userService.createUser({
        email: body.email,
      })
      
      this.setStatus(201)
      return {
        success: true,
        data: user,
        message: 'Usuário criado com sucesso'
      }
      
    } catch (error: any) {
      console.log('Erro capturado no controller:', error.message)
      
      // Se for HttpError, usa o status code e mensagem específicos
      if (error instanceof HttpError) {
        this.setStatus(error.statusCode)
        return {
          success: false,
          error: error.message,
          statusCode: error.statusCode
        }
      }
      
      // Erro genérico
      console.error('Erro inesperado no controller:', error)
      this.setStatus(500)
      return {
        success: false,
        error: 'Erro interno do servidor',
        statusCode: 500
      }
    }
  }
}
