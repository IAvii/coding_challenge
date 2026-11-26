import { Router } from 'express'
import { listStores, saveRating } from '../controllers/store.controller.js'
import { authenticate, authorize } from '../middleware/auth.js'
import { validate, validateQuery } from '../middleware/validate.js'
import { ratingSchema } from '../validators/rating.js'
import { storeListQuerySchema } from '../validators/store.js'

const router = Router()

router.use(authenticate, authorize('USER'))

router.get('/', validateQuery(storeListQuerySchema), listStores)
router.put('/:id/rating', validate(ratingSchema), saveRating)

export default router
