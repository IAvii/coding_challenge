import { Router } from 'express'
import { authenticate, authorize } from '../middleware/auth.js'

const router = Router()

router.use(authenticate, authorize('USER'))

function pending(req, res) {
  res.status(501).json({ message: 'Store endpoints are not implemented yet' })
}

router.get('/', pending)
router.put('/:id/rating', pending)

export default router
