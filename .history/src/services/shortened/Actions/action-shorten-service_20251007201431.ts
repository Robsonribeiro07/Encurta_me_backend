import {
  EditShortenService,
  type IEditShortenParams,
  type IEditShortenParamsBody,
} from './helpers/edit-shorten-service'

export class ShortenActionsService {
  async updateShorten({ newData, userId, shortenId }: IEditShortenParamsBody & IEditShortenParams) {
    return await EditShortenService({
      newData,
      userId,
      shortenId,
    })
  }
}
