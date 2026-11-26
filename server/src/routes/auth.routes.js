import { Router } from 'express'
import { login, me, register, updatePassword } from '../controllers/auth.controller.js'
import { authenticate } from '../middleware/auth.js'
import { validate } from '../middleware/validate.js'
import { changePasswordSchema, loginSchema, registerSchema } from '../validators/auth.js'

const router = Router()

router.post('/register', validate(registerSchema), register)
router.post('/login', validate(loginSchema), login)
router.get('/me', authenticate, me)
router.patch('/password', authenticate, validate(changePasswordSchema), updatePassword)

export default router
