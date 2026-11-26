import { z } from 'zod'

export const ownerDashboardQuerySchema = z.object({
  sortBy: z.enum(['name', 'email', 'rating']).default('name'),
  order: z.enum(['asc', 'desc']).default('asc')
})
