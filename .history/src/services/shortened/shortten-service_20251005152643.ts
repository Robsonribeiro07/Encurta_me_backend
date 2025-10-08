import { createNewShortenHelper, type ICreateNewShortenParams } from './helpers/create-new-shorten'

export class ShorteenSerice {
  async createUser({ url, userId }: ICreateNewShortenParams) {
    return await createNewShortenHelper({ url, userId })
  }
}
