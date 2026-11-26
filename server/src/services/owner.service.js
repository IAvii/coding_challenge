import prisma from '../lib/prisma.js'
import AppError from '../utils/AppError.js'
import { averageRating } from '../utils/rating.js'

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

  const ratings = await prisma.rating.findMany({
    where: { storeId: store.id },
    include: { user: { select: { id: true, name: true, email: true } } },
    orderBy: getOrderBy(query)
  })

  return {
    store: {
      id: store.id,
      name: store.name,
      address: store.address
    },
    averageRating: averageRating(ratings.map((rating) => rating.value)),
    ratings: ratings.map((rating) => ({
      id: rating.id,
      value: rating.value,
      user: rating.user
    }))
  }
}
