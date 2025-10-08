import {
  EditShortenService,
  type IEditShortenParams,
  type IEditShortenParamsBody,
} from './helpers/edit-shorten-service'

export class ShortenActionsService {
  async editShorten(params: IEditShortenParamsBody & IEditShortenParams) {
    return await EditShortenService(params)
  }
}
