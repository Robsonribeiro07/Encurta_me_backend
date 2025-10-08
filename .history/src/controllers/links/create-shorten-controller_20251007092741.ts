import { Body, Controller, Get, Post, Route, Tags, Request } from 'tsoa'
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
    return await this.shortenService.createShorten({ ...body, userId: req.userId })
  }
  @Get('/all-shorten')
  public async getAllShorten(@Request() req: AuthenticatedRequest) {
    return await this.shortenService.getAllShorten(req.userId!)
  }
  @Get('/statistics/last-month')
  public async getStatisticsLastMonth(@Request() req: AuthenticatedRequest) {
    return await this.shortenService.getStatisticsLastMonth(req.userId!)
  }
}
