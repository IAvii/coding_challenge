import { z } from 'zod'
import { addressField, emailField, nameField, passwordField } from './auth.js'

export const createUserSchema = z.object({
  name: nameField,
  email: emailField,
  address: addressField,
  password: passwordField,
  role: z.enum(['ADMIN', 'USER'])
})
