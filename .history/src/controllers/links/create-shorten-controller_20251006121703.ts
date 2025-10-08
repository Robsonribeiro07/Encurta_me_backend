import { Body, Controller, Get, Post, Query, Route, Tags } from 'tsoa'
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
  @Get('/all-shorten/{userId}')
  public async getAllShorten(@Query() userId: string) {
    return await this.shortenService.getAllShorten(userId)
  }
}
