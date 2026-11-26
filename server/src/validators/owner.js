import { z } from 'zod'
import { paginationFields } from './pagination.js'

export const ownerDashboardQuerySchema = z.object({
  ...paginationFields,
  sortBy: z.enum(['name', 'email', 'rating']).default('name'),
  order: z.enum(['asc', 'desc']).default('asc')
})
