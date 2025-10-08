import { Body, Controller, Get, Post, Query, Route, Tags, Request } from 'tsoa'
import { ShortenService } from '../../services/shortened/shortten-service'
import type { ICreateNewShortenParams } from '../../services/shortened/helpers/create-new-shorten'
import type { AuthenticatedRequest } from '../../middleware/auth-middlaware'

@Route('links')
@Tags('Links')
export class CreateShortenController extends Controller {
  private shortenService = new ShortenService()

  @Post('/shorten')
  public async createShortLink(
    @Body() body: ICreateNewShortenParams,
    @Request() req: AuthenticatedRequest,
  ) {
    console.log(req.userId)
    return await this.shortenService.createShorten({ ...body, userId: req.userId })
  }
  @Get('/all-shorten')
  public async getAllShorten(@Query() userId: string) {
    return await this.shortenService.getAllShorten(userId)
  }
}
