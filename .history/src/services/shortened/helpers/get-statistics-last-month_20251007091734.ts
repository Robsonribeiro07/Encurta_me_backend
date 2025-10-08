import { BadRequestError } from '../../../controllers/erros/http-erros'

interface IGetStatisticsLastMonthProps {
  userId: string
}
export async function getStaticstLastMonth({ userId }: IGetStatisticsLastMonthProps) {
  if (!userId) throw new BadRequestError('User ID is required')
}
