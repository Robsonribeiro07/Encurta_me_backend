import { Controller, Get, Route, Tags } from 'tsoa'

@Route('links')
@Tags('Links')
export class CreateShortenController extends Controller {
  @Get('/')
  public async createShortLink(): Promise<string> {
    return 'Link shortened successfully'
  }
}
