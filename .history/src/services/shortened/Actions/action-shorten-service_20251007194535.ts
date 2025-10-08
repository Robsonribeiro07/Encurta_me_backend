import { EditShortenService, type IEditShortenParams } from './helpers/edit-shorten-service'

export class ShortenActionsService {
  async editShorten(params: IEditShortenParams) {
    return await EditShortenService(params)
  }
}
