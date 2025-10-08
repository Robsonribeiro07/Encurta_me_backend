import { createNewShortenHelper, type ICreateNewShortenParams } from './helpers/create-new-shorten'

export class ShortenService {
  async createShorten({ originalUrl, userId, customUrl }: ICreateNewShortenParams) {
    return await createNewShortenHelper({ originalUrl, userId, customUrl })
  }
}
