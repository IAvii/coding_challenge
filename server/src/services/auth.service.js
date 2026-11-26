import prisma from '../lib/prisma.js'
import AppError from '../utils/AppError.js'
import { hashPassword, verifyPassword } from '../utils/password.js'
import { signToken } from '../utils/token.js'

export function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    address: user.address,
    role: user.role
  }
}

export async function registerUser(input) {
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
      role: 'USER'
    }
  })

  return { token: signToken(user), user: publicUser(user) }
}

export async function loginUser(input) {
  const user = await prisma.user.findUnique({ where: { email: input.email } })

  if (!user || !(await verifyPassword(input.password, user.passwordHash))) {
    throw new AppError(401, 'Invalid email or password')
  }

  return { token: signToken(user), user: publicUser(user) }
}

export async function changePassword(userId, input) {
  const user = await prisma.user.findUnique({ where: { id: userId } })

  if (!user) {
    throw new AppError(404, 'User not found')
  }

  const matches = await verifyPassword(input.currentPassword, user.passwordHash)

  if (!matches) {
    throw new AppError(400, 'Current password is incorrect')
  }

  if (input.currentPassword === input.newPassword) {
    throw new AppError(400, 'New password must be different from the current password')
  }

  await prisma.user.update({
    where: { id: userId },
    data: { passwordHash: await hashPassword(input.newPassword) }
  })

  return { message: 'Password updated' }
}
