import { BadRequestError } from '../../../controllers/erros/http-erros'

interface ICreateNewShortenParams {
  url: string
  id: string
}
export async function createNewShortenHelper({ url, id }: ICreateNewShortenParams) {
  if (!url || id) throw new BadRequestError('Url and Id are required')
}
