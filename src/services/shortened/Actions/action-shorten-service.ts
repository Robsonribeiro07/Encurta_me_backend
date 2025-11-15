import { DeleteShortenService, type IDeleteShorten } from './helpers/delete-shorten-service'
import {
  EditShortenService,
  type IEditShortenParams,
  type IEditShortenParamsBody,
} from './helpers/edit-shorten-service'

export class ShortenActionsService {
  async updateShorten({ newData, userId }: IEditShortenParamsBody & IEditShortenParams) {
    return await EditShortenService({
      newData,
      userId,
    })
  }
  async deleteShorten({ shortenedIuid, userId }: IDeleteShorten & IEditShortenParams) {
    return await DeleteShortenService({
      userId,
      shortenedIuid,
    })
  }
}
