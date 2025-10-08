import { startOfMonth, subMonths } from 'date-fns'
import { BadRequestError } from '../../../controllers/erros/http-erros'
import { ShortenedUrlModel } from '../../../models/shortened_urls-schema'

interface IGetStatisticsLastMonthProps {
  userId: string
}
export async function getStaticstLastMonth({ userId }: IGetStatisticsLastMonthProps) {
  if (!userId) throw new BadRequestError('User ID is required')

  try {
    const now = new Date()
    const startOfLasthMonth = startOfMonth(subMonths(now, 1))
    const startOfThisMonth = startOfMonth(now)

    const stats = await ShortenedUrlModel.aggregate([
      {
        $match: {
          createdAt: {
            $gte: startOfLasthMonth,
            $lt: startOfThisMonth,
          },
        },
      },
      {
        $group: {
          _id: null,
          totalClicks: { $sum: '$clicks' },
          totalUrls: { $sum: 1 },
        },
      },
    ])
  } catch (error) {
    if (error instanceof BadRequestError) throw new BadRequestError('Failed to get statistics')
  }
}
