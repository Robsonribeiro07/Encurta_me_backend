import {
  createNewShortenHelper,
  type ICreateNewShortenParams,
} from './shorten/helpers/create-new-shorten'
import { GetAllShortenHelper, type IGetAllShortenProps } from './shorten/helpers/get-all-shorten'
import { getStaticstLastMonthHelper } from './shorten/helpers/get-statistics-last-month'

export class ShortenService {
  async createShorten({ originalUrl, userId, customUrl, expiresAt }: ICreateNewShortenParams) {
    return await createNewShortenHelper({ originalUrl, userId, customUrl, expiresAt })
  }
  async getAllShorten({ userId, page, limit, filter }: IGetAllShortenProps) {
    return await GetAllShortenHelper({ userId, page, limit, filter })
  }
  async getStatisticsLastMonth(userId: string) {
    return await getStaticstLastMonthHelper({ userId })
  }
}
