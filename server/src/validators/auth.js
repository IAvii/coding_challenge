import { z } from 'zod'

export const nameField = z
  .string()
  .trim()
  .min(20, 'Name must be at least 20 characters')
  .max(60, 'Name must be at most 60 characters')

export const emailField = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email('Enter a valid email address'))

export const addressField = z
  .string()
  .trim()
  .min(1, 'Address is required')
  .max(400, 'Address must be at most 400 characters')

export const passwordField = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .max(16, 'Password must be at most 16 characters')
  .regex(/[A-Z]/, 'Password must include an uppercase letter')
  .regex(/[^A-Za-z0-9]/, 'Password must include a special character')

export const registerSchema = z.object({
  name: nameField,
  email: emailField,
  address: addressField,
  password: passwordField
})

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'Password is required')
})

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: passwordField
})
