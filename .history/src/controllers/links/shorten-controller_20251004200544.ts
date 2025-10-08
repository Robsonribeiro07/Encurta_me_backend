import { Controller, Get, Post, Route, Body, Tags, SuccessResponse, Example, Path } from 'tsoa';

interface ShortenUrlRequest {
  url: string;
  customAlias?: string;
}

interface ShortenUrlResponse {
  id: string;
  originalUrl: string;
  shortUrl: string;
  shortCode: string;
  createdAt: string;
}

interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
}

@Route('api/links')
@Tags('URL Shortener')
export class ShortenController extends Controller {
  
  /**
   * Encurtar uma URL
   * @summary Cria uma versão encurtada de uma URL longa
   * @param requestBody Dados da URL a ser encurtada
   */
  @Post('shorten')
  @SuccessResponse('201', 'URL encurtada com sucesso')
  @Example<ShortenUrlResponse>({
    id: 'abc123',
    originalUrl: 'https://www.google.com/search?q=typescript',
    shortUrl: 'http://localhost:3000/abc123',
    shortCode: 'abc123',
    createdAt: '2025-10-04T10:30:00Z'
  })
  public async shortenUrl(@Body() requestBody: ShortenUrlRequest): Promise<ShortenUrlResponse> {
    try {
      // Validar URL
      new URL(requestBody.url);
      
      // Gerar código único (implementação simplificada)
      const shortCode = requestBody.customAlias || this.generateShortCode();
      
      // Simular criação no banco de dados
      const shortenedUrl: ShortenUrlResponse = {
        id: shortCode,
        originalUrl: requestBody.url,
        shortUrl: `http://localhost:3000/${shortCode}`,
        shortCode: shortCode,
        createdAt: new Date().toISOString()
      };

      this.setStatus(201);
      return shortenedUrl;
      
    } catch (error) {
      this.setStatus(400);
      throw new Error('URL inválida. Certifique-se de incluir o protocolo (http:// ou https://)');
    }
  }

  /**
   * Listar todas as URLs encurtadas
   * @summary Retorna uma lista de todas as URLs encurtadas
   */
  @Get('list')
  @SuccessResponse('200', 'Lista de URLs recuperada com sucesso')
  @Example<ShortenUrlResponse[]>([
    {
      id: 'abc123',
      originalUrl: 'https://www.google.com',
      shortUrl: 'http://localhost:3000/abc123',
      shortCode: 'abc123',
      createdAt: '2025-10-04T10:30:00Z'
    }
  ])
  public async listUrls(): Promise<ShortenUrlResponse[]> {
    // Simular busca no banco de dados
    const urls: ShortenUrlResponse[] = [
      {
        id: 'abc123',
        originalUrl: 'https://www.google.com',
        shortUrl: 'http://localhost:3000/abc123',
        shortCode: 'abc123',
        createdAt: '2025-10-04T10:30:00Z'
      },
      {
        id: 'def456',
        originalUrl: 'https://www.github.com',
        shortUrl: 'http://localhost:3000/def456',
        shortCode: 'def456',
        createdAt: '2025-10-04T11:15:00Z'
      }
    ];

    return urls;
  }

  /**
   * Buscar URL por código
   * @summary Recupera uma URL específica pelo seu código
   * @param shortCode Código da URL encurtada
   */
  @Get('{shortCode}')
  @SuccessResponse('200', 'URL encontrada')
  @Example<ShortenUrlResponse>({
    id: 'abc123',
    originalUrl: 'https://www.google.com',
    shortUrl: 'http://localhost:3000/abc123',
    shortCode: 'abc123',
    createdAt: '2025-10-04T10:30:00Z'
  })
  public async getUrlByCode(@Path() shortCode: string): Promise<ShortenUrlResponse> {
    // Simular busca no banco de dados
    if (shortCode === 'abc123') {
      return {
        id: 'abc123',
        originalUrl: 'https://www.google.com',
        shortUrl: 'http://localhost:3000/abc123',
        shortCode: 'abc123',
        createdAt: '2025-10-04T10:30:00Z'
      };
    }

    this.setStatus(404);
    throw new Error('URL não encontrada');
  }

  /**
   * Gerar código aleatório para URL
   * @private
   */
  private generateShortCode(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }
}
