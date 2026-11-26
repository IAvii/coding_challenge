import prisma from '../lib/prisma.js'
import AppError from '../utils/AppError.js'
import { getTextFilter } from '../utils/query.js'
import { averageRating } from '../utils/rating.js'
import { paginateItems } from '../utils/pagination.js'
import { sortStores } from '../utils/sort.js'

export async function listStores(userId, query) {
  const where = {
    name: getTextFilter(query.name),
    address: getTextFilter(query.address)
  }

  const stores = await prisma.store.findMany({
    where,
    include: { ratings: { select: { userId: true, value: true } } }
  })

  const items = stores.map((store) => {
    const ownRating = store.ratings.find((rating) => rating.userId === userId)

    return {
      id: store.id,
      name: store.name,
      address: store.address,
      rating: averageRating(store.ratings.map((rating) => rating.value)),
      userRating: ownRating ? ownRating.value : null
    }
  })

  const result = paginateItems(sortStores(items, query.sortBy, query.order), query)
  return { stores: result.items, pagination: result.pagination }
}

export async function saveRating(userId, storeId, value) {
  if (!Number.isInteger(storeId)) {
    throw new AppError(400, 'Invalid store id')
  }

  const store = await prisma.store.findUnique({ where: { id: storeId } })

  if (!store) {
    throw new AppError(404, 'Store not found')
  }

  const rating = await prisma.rating.upsert({
    where: {
      userId_storeId: { userId, storeId }
    },
    update: { value },
    create: { userId, storeId, value }
  })

  return { rating: { id: rating.id, value: rating.value } }
}
