import { Body, Controller, Post, Route, Tags, SuccessResponse, Example } from 'tsoa'
import { UserService } from '../../services/user/user-service'
import type { IUserSchema } from '../../models/user-schema'

// Interface para request de criação de usuário
interface CreateUserRequest {
  email: string
}

// Interface para response
interface CreateUserResponse {
  _id: string
  email: string
  createdAt: string
  updatedAt: string
}

// Interface para erro
interface ErrorResponse {
  error: string
  message?: string
}

@Route('user')
@Tags('Users')
export class UserController extends Controller {
  private userService: UserService = new UserService()

  /**
   * Criar um novo usuário
   * @summary Cria um novo usuário com email
   * @param body Dados do usuário a ser criado
   */
  @Post('/create')
  @SuccessResponse('201', 'Usuário criado com sucesso')
  @Example<CreateUserResponse>({
    _id: '507f1f77bcf86cd799439011',
    email: 'usuario@exemplo.com',
    createdAt: '2025-10-04T10:30:00Z',
    updatedAt: '2025-10-04T10:30:00Z'
  })
  public async createUser(@Body() body: CreateUserRequest): Promise<CreateUserResponse | ErrorResponse> {
    console.log('Dados recebidos:', body)
    
    try {
      // Validação básica
      if (!body.email || typeof body.email !== 'string') {
        this.setStatus(400)
        return { 
          error: 'Email é obrigatório e deve ser uma string válida',
          message: 'Por favor, forneça um email válido'
        }
      }

      // Validação de formato de email simples
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(body.email)) {
        this.setStatus(400)
        return { 
          error: 'Formato de email inválido',
          message: 'Por favor, forneça um email com formato válido'
        }
      }

      const user = await this.userService.createUser({
        email: body.email,
      })
      
      if (!user) {
        this.setStatus(500)
        return { 
          error: 'Erro ao criar usuário',
          message: 'Não foi possível criar o usuário'
        }
      }
      
      this.setStatus(201)
      // Retorna o objeto como está, o MongoDB já inclui os timestamps
      return {
        _id: user._id.toString(),
        email: user.email,
        createdAt: user.createdAt || new Date().toISOString(),
        updatedAt: user.updatedAt || new Date().toISOString()
      }
      
    } catch (error: any) {
      console.error('Erro ao criar usuário:', error)
      
      // Verificar se é erro de duplicata (email já existe)
      if (error.code === 11000) {
        this.setStatus(409)
        return { 
          error: 'Email já cadastrado',
          message: 'Este email já está em uso por outro usuário'
        }
      }
      
      this.setStatus(500)
      return { 
        error: 'Erro interno do servidor',
        message: 'Falha ao criar usuário. Tente novamente.'
      }
    }
  }
}
