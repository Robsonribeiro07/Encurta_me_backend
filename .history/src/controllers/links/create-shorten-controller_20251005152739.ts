import { Controller, Get, Post, Route, Tags } from 'tsoa'
import { ShorteenSerice } from '../../services/shortened/shortten-service'

@Route('links')
@Tags('Links')
export class CreateShortenController extends Controller {
  private shortenService = new ShorteenSerice()

  @Post('/shorten')
  public async createShortLink(): Promise<string> {
    return 'Link shortened successfully'
  }
}
