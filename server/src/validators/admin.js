import { z } from 'zod'
import { paginationFields } from './pagination.js'

export const listUsersQuerySchema = z.object({
  ...paginationFields,
  name: z.string().trim().optional(),
  email: z.string().trim().optional(),
  address: z.string().trim().optional(),
  role: z.enum(['ADMIN', 'USER', 'STORE_OWNER']).optional(),
  sortBy: z.enum(['name', 'email', 'address', 'role']).default('name'),
  order: z.enum(['asc', 'desc']).default('asc')
})

export const listStoresQuerySchema = z.object({
  ...paginationFields,
  name: z.string().trim().optional(),
  email: z.string().trim().optional(),
  address: z.string().trim().optional(),
  sortBy: z.enum(['name', 'email', 'address', 'rating']).default('name'),
  order: z.enum(['asc', 'desc']).default('asc')
})
