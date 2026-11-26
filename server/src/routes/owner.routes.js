import { Router } from 'express'
import { authenticate, authorize } from '../middleware/auth.js'

const router = Router()

router.use(authenticate, authorize('STORE_OWNER'))

function pending(req, res) {
  res.status(501).json({ message: 'Owner endpoints are not implemented yet' })
}

router.get('/dashboard', pending)

export default router
