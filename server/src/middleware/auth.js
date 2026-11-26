import prisma from '../lib/prisma.js'
import AppError from '../utils/AppError.js'
import { verifyToken } from '../utils/token.js'

export async function authenticate(req, res, next) {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null

  if (!token) {
    throw new AppError(401, 'Authentication required')
  }

  let payload
  try {
    payload = verifyToken(token)
  } catch {
    throw new AppError(401, 'Invalid or expired token')
  }

  const user = await prisma.user.findUnique({ where: { id: Number(payload.sub) } })

  if (!user) {
    throw new AppError(401, 'This account no longer exists')
  }

  req.user = user
  next()
}

export function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw new AppError(403, 'You do not have access to this resource')
    }

    next()
  }
}
