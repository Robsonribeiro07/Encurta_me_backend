import { createNewShortenHelper, type ICreateNewShortenParams } from './helpers/create-new-shorten'
import { GetAllShortenHelper, type IGetAllShortenProps } from './helpers/get-all-shorten'
import { getStaticstLastMonthHelper } from './helpers/get-statistics-last-month'

export class ShortenService {
  async createShorten({ originalUrl, userId, customUrl, expiresAt }: ICreateNewShortenParams) {
    return await createNewShortenHelper({ originalUrl, userId, customUrl, expiresAt })
  }
  async getAllShorten({ userId, page, limit, filter, filterInput }: IGetAllShortenProps) {
    return await GetAllShortenHelper({ userId, page, limit, filter, filterInput })
  }
  async getStatisticsLastMonth(userId: string) {
    return await getStaticstLastMonthHelper({ userId })
  }
}
