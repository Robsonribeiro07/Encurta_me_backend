import { Body, Controller, Get, Post, Route, Tags } from 'tsoa'
import { ShortenService } from '../../services/shortened/shortten-service'
import type { ICreateNewShortenParams } from '../../services/shortened/helpers/create-new-shorten'

@Route('links')
@Tags('Links')
export class CreateShortenController extends Controller {
  private shortenService = new ShortenService()

  @Post('/shorten')
  public async createShortLink(@Body() body: ICreateNewShortenParams) {
    return await this.shortenService.createShorten({ ...body })
  }
}
