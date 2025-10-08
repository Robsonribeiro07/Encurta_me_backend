import { Body, Controller, Get, Post, Route, Tags, Request, Query } from 'tsoa'
import type { ICreateNewShortenParams } from '../../services/shortened/shorten/helpers/create-new-shorten'
import type { AuthenticatedRequest } from '../../middleware/auth-middlaware'
import type { IGetAllShortenProps } from '../../services/shortened/shorten/helpers/get-all-shorten'
import { ShortenActionsService } from '../../services/shortened/Actions/action-shorten-service'

@Route('links/update')
@Tags('Links')
export class CreateShortenController extends Controller {
  private shortenService = new ShortenActionsService()
}
