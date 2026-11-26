import { Router } from 'express'
import { authenticate, authorize } from '../middleware/auth.js'

const router = Router()

router.use(authenticate, authorize('ADMIN'))

function pending(req, res) {
  res.status(501).json({ message: 'Admin endpoints are not implemented yet' })
}

router.get('/dashboard', pending)
router.get('/users', pending)
router.post('/users', pending)
router.get('/users/:id', pending)
router.get('/stores', pending)
router.post('/stores', pending)

export default router
