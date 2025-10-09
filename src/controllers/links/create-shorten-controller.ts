import { Body, Controller, Get, Post, Route, Tags, Request, Query } from 'tsoa'
import type { ICreateNewShortenParams } from '../../services/shortened/shorten/helpers/create-new-shorten'
import type { AuthenticatedRequest } from '../../middleware/auth-middlaware'
import type { IGetAllShortenProps } from '../../services/shortened/shorten/helpers/get-all-shorten'
import { ShortenService } from '../../services/shortened/shorten/shortten-service'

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
  public async getAllShorten(
    @Request() req: AuthenticatedRequest,
    @Query() page: number,
    @Query() limit: number,
    @Query() filter: 'all' | 'active' | 'inactive' | 'pending' | 'expired',
    @Query() filterInput?: string,
  ) {
    return await this.shortenService.getAllShorten({
      userId: req.userId!,
      page,
      limit,
      filter,
      filterInput,
    })
  }
  @Get('/statistics/last-month')
  public async getStatisticsLastMonth(@Request() req: AuthenticatedRequest) {
    return await this.shortenService.getStatisticsLastMonth(req.userId!)
  }
}
