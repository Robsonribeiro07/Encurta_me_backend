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
    const startOfTwoMonthsAgo = startOfMonth(subMonths(now, 2))

    // Garantir que estamos pegando apenas os dados do usuário específico
    // e dentro do intervalo de datas correto

    const LastMonthStats = await ShortenedUrlModel.aggregate([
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

    const prevMonthStats = await ShortenedUrlModel.aggregate([
      {
        $match: {
          createdAt: {
            $gte: {
              startOfTwoMonthsAgo,
            },
            $lt: startOfLasthMonth,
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

    const last = LastMonthStats[0] || { totalClicks: 0, totalUrls: 0 }
    const prev = prevMonthStats[0] || { totalClicks: 0, totalUrls: 0 }

    const linkChanger =
      prev.totalLinks === 0
        ? last.totalLinks * 100
        : ((last.totalLinks - prev.totalLinks) / prev.totalLinks) * 100
    const clickChanger =
      prev.totalClicks === 0
        ? last.totalClicks * 100
        : ((last.totalClicks - prev.totalClicks) / prev.totalClicks) * 100

    return {
      totalClicks: last.totalClicks,
      totalUrls: last.totalUrls,
      linkChanger,
      clickChanger,
    }
  } catch (error) {
    if (error instanceof BadRequestError) throw new BadRequestError('Failed to get statistics')
  }
}
