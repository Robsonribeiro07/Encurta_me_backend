import { createNewShortenHelper, type ICreateNewShortenParams } from './helpers/create-new-shorten'

export class ShorteenService {
  async createShorten({ url, userId, customUrl }: ICreateNewShortenParams) {
    return await createNewShortenHelper({ url, userId, customUrl })
  }
}
