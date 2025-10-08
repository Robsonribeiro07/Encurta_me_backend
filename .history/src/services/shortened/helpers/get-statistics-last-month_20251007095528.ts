import { startOfMonth, subMonths } from 'date-fns'
import { BadRequestError, InternalServerError } from '../../../controllers/erros/http-erros'
import { ShortenedUrlModel } from '../../../models/shortened_urls-schema'

interface IGetStatisticsLastMonthProps {
  userId: string
}

export async function getStaticstLastMonthHelper({ userId }: IGetStatisticsLastMonthProps) {
  if (!userId) throw new BadRequestError('User ID is required')

  try {
    const now = new Date()
    const startOfLastMonth = startOfMonth(subMonths(now, 1))
    const startOfThisMonth = startOfMonth(now)
    const startOfTwoMonthsAgo = startOfMonth(subMonths(now, 2))

    // CORRIGIDO: Adicionado userId no match
    const LastMonthStats = await ShortenedUrlModel.aggregate([
      {
        $match: {
          userId, // ← ADICIONADO
          createdAt: {
            $gte: startOfLastMonth,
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
          userId,
          createdAt: {
            $gte: startOfTwoMonthsAgo,
            $lt: startOfLastMonth,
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
      prev.totalUrls === 0
        ? last.totalUrls > 0
          ? 100
          : 0 // ← MELHORADO
        : ((last.totalUrls - prev.totalUrls) / prev.totalUrls) * 100

    const clickChanger =
      prev.totalClicks === 0
        ? last.totalClicks > 0
          ? 100
          : 0 // ← MELHORADO
        : ((last.totalClicks - prev.totalClicks) / prev.totalClicks) * 100

    return {
      totalClicks: last.totalClicks,
      totalUrls: last.totalUrls,
      linkChanger: Math.round(linkChanger * 100) / 100, // ← Arredondado para 2 casas decimais
      clickChanger: Math.round(clickChanger * 100) / 100, // ← Arredondado para 2 casas decimais
    }
  } catch (error) {
    // CORRIGIDO: Error handling adequado
    if (error instanceof BadRequestError) {
      throw error // Re-throw BadRequestError sem modificar
    }
    console.error('Error getting statistics:', error)
    throw new InternalServerError('Failed to get statistics')
  }
}
