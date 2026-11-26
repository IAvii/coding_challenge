import prisma from '../lib/prisma.js'
import AppError from '../utils/AppError.js'
import { formatAverageRating } from '../utils/rating.js'
import { createPagination, getPagination } from '../utils/pagination.js'

function getOrderBy(query) {
  if (query.sortBy === 'rating') {
    return { value: query.order }
  }

  return { user: { [query.sortBy]: query.order } }
}

export async function getDashboard(userId, query) {
  const store = await prisma.store.findUnique({ where: { ownerId: userId } })

  if (!store) {
    throw new AppError(404, 'No store is linked to this account')
  }

  const where = { storeId: store.id }
  const [average, total, ratings] = await Promise.all([
    prisma.rating.aggregate({ where, _avg: { value: true } }),
    prisma.rating.count({ where }),
    prisma.rating.findMany({
      where,
      include: { user: { select: { id: true, name: true, email: true } } },
      orderBy: [getOrderBy(query), { id: 'asc' }],
      ...getPagination(query)
    })
  ])

  return {
    store: {
      id: store.id,
      name: store.name,
      address: store.address
    },
    averageRating: formatAverageRating(average._avg.value),
    pagination: createPagination(total, query.page, query.pageSize),
    ratings: ratings.map((rating) => ({
      id: rating.id,
      value: rating.value,
      user: rating.user
    }))
  }
}
