import { z } from 'zod'
import { addressField, emailField, nameField, passwordField } from './auth.js'
import { paginationFields } from './pagination.js'

export const createStoreSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Store name is required')
    .max(100, 'Store name must be at most 100 characters'),
  email: emailField,
  address: addressField,
  ownerName: nameField,
  ownerEmail: emailField,
  ownerPassword: passwordField,
  ownerAddress: addressField
})

export const storeListQuerySchema = z.object({
  ...paginationFields,
  name: z.string().trim().optional(),
  address: z.string().trim().optional(),
  sortBy: z.enum(['name', 'address', 'rating']).default('name'),
  order: z.enum(['asc', 'desc']).default('asc')
})
