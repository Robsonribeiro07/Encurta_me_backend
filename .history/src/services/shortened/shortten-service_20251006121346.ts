import { createNewShortenHelper, type ICreateNewShortenParams } from './helpers/create-new-shorten'
import { GetAllShortenHelper } from './helpers/get-all-shorten'

export class ShortenService {
  async createShorten({ originalUrl, userId, customUrl, expiresAt }: ICreateNewShortenParams) {
    return await createNewShortenHelper({ originalUrl, userId, customUrl, expiresAt })
  }
  async getAllShorten(userId: string) {
    return await GetAllShortenHelper({ userId })
  }
}
