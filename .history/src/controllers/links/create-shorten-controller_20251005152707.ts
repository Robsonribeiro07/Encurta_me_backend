import { Controller, Get, Post, Route, Tags } from 'tsoa'

@Route('links')
@Tags('Links')
export class CreateShortenController extends Controller {
  @Post('/shorten')
  public async createShortLink(): Promise<string> {
    return 'Link shortened successfully'
  }
}
