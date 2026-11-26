import prisma from '../lib/prisma.js'
import AppError from '../utils/AppError.js'
import { hashPassword } from '../utils/password.js'
import { getSort, getTextFilter } from '../utils/query.js'
import { averageRating } from '../utils/rating.js'

const userInclude = {
  store: {
    include: {
      ratings: { select: { value: true } }
    }
  }
}

function toUser(user) {
  const ratings = user.store ? user.store.ratings.map((rating) => rating.value) : []

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    address: user.address,
    role: user.role,
    rating: user.role === 'STORE_OWNER' ? averageRating(ratings) : null
  }
}

function toStore(store) {
  return {
    id: store.id,
    name: store.name,
    email: store.email,
    address: store.address,
    rating: averageRating(store.ratings.map((rating) => rating.value))
  }
}

export async function getDashboard() {
  const [totalUsers, totalStores, totalRatings] = await Promise.all([
    prisma.user.count(),
    prisma.store.count(),
    prisma.rating.count()
  ])

  return { totalUsers, totalStores, totalRatings }
}

export async function listUsers(query) {
  const where = {
    name: getTextFilter(query.name),
    email: getTextFilter(query.email),
    address: getTextFilter(query.address),
    role: query.role || undefined
  }

  const users = await prisma.user.findMany({
    where,
    orderBy: getSort(query, ['name', 'email', 'address', 'role'], 'name'),
    include: userInclude
  })

  return { users: users.map(toUser) }
}

export async function getUser(id) {
  if (!Number.isInteger(id)) {
    throw new AppError(400, 'Invalid user id')
  }

  const user = await prisma.user.findUnique({ where: { id }, include: userInclude })

  if (!user) {
    throw new AppError(404, 'User not found')
  }

  return { user: toUser(user) }
}

export async function createUser(input) {
  const existing = await prisma.user.findUnique({ where: { email: input.email } })

  if (existing) {
    throw new AppError(409, 'An account with this email already exists')
  }

  const user = await prisma.user.create({
    data: {
      name: input.name,
      email: input.email,
      address: input.address,
      passwordHash: await hashPassword(input.password),
      role: input.role
    }
  })

  return { user: toUser({ ...user, store: null }) }
}

export async function listStores(query) {
  const where = {
    name: getTextFilter(query.name),
    email: getTextFilter(query.email),
    address: getTextFilter(query.address)
  }

  const stores = await prisma.store.findMany({
    where,
    include: { ratings: { select: { value: true } } }
  })

  const items = stores.map(toStore)
  const direction = query.order === 'desc' ? -1 : 1

  items.sort((left, right) => {
    if (query.sortBy === 'rating') {
      if (left.rating === null && right.rating === null) return 0
      if (left.rating === null) return 1
      if (right.rating === null) return -1
      return (left.rating - right.rating) * direction
    }

    return (
      String(left[query.sortBy]).localeCompare(String(right[query.sortBy]), undefined, {
        sensitivity: 'base'
      }) * direction
    )
  })

  return { stores: items }
}

export async function createStore(input) {
  const [storeExists, ownerExists] = await Promise.all([
    prisma.store.findUnique({ where: { email: input.email } }),
    prisma.user.findUnique({ where: { email: input.ownerEmail } })
  ])

  if (storeExists) {
    throw new AppError(409, 'A store with this email already exists')
  }

  if (ownerExists) {
    throw new AppError(409, 'An account with this email already exists')
  }

  const passwordHash = await hashPassword(input.ownerPassword)

  const store = await prisma.$transaction(async (tx) => {
    const owner = await tx.user.create({
      data: {
        name: input.ownerName,
        email: input.ownerEmail,
        address: input.ownerAddress,
        passwordHash,
        role: 'STORE_OWNER'
      }
    })

    return tx.store.create({
      data: {
        name: input.name,
        email: input.email,
        address: input.address,
        ownerId: owner.id
      }
    })
  })

  return { store: toStore({ ...store, ratings: [] }) }
}
