import { Body, Controller, Route, Tags, Request, Patch, Put } from 'tsoa'
import { ShortenActionsService } from '../../services/shortened/Actions/action-shorten-service'
import type { AuthenticatedRequest } from '../../middleware/auth-middlaware'
import type { IEditShortenParamsBody } from '../../services/shortened/Actions/helpers/edit-shorten-service'
import type { IDeleteShorten } from '../../services/shortened/Actions/helpers/delete-shorten-service'

@Route('links/actions')
@Tags('Links Actions')
export class ActionsShortenController extends Controller {
  private shortenActionsService = new ShortenActionsService()

  @Patch('/update/shorten')
  public async updateShortLink(
    @Body() body: IEditShortenParamsBody,
    @Request() req: AuthenticatedRequest,
  ) {
    return await this.shortenActionsService.updateShorten({
      ...body,
      userId: req.userId!,
    })
  }
  @Put('/delete/shorten')
  public async deleteShortenLink(
    @Body() body: IDeleteShorten,
    @Request() req: AuthenticatedRequest,
  ) {
    return await this.shortenActionsService.deleteShorten({
      ...body,
      userId: req.userId!,
    })
  }
}
