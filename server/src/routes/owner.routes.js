import { Router } from 'express'
import { getDashboard } from '../controllers/owner.controller.js'
import { authenticate, authorize } from '../middleware/auth.js'
import { validateQuery } from '../middleware/validate.js'
import { ownerDashboardQuerySchema } from '../validators/owner.js'

const router = Router()

router.use(authenticate, authorize('STORE_OWNER'))

router.get('/dashboard', validateQuery(ownerDashboardQuerySchema), getDashboard)

export default router
