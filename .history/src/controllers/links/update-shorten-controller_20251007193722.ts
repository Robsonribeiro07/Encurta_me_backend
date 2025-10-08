import { Body, Controller, Get, Post, Route, Tags, Request, Query } from 'tsoa'
import { ShortenService } from '../../services/shortened/shortten-service'
import type { ICreateNewShortenParams } from '../../services/shortened/shorten/helpers/create-new-shorten'
import type { AuthenticatedRequest } from '../../middleware/auth-middlaware'
import type { IGetAllShortenProps } from '../../services/shortened/shorten/helpers/get-all-shorten'

@Route('links/update')
@Tags('Links')
export class CreateShortenController extends Controller {
  private shortenService = new ShortenService()
}
