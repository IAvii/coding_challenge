import { Router } from 'express'
import {
  addStore,
  addUser,
  getDashboard,
  getUser,
  listStores,
  listUsers
} from '../controllers/admin.controller.js'
import { authenticate, authorize } from '../middleware/auth.js'
import { validate, validateParams, validateQuery } from '../middleware/validate.js'
import { listStoresQuerySchema, listUsersQuerySchema } from '../validators/admin.js'
import { idParamsSchema } from '../validators/params.js'
import { createStoreSchema } from '../validators/store.js'
import { createUserSchema } from '../validators/user.js'

const router = Router()

router.use(authenticate, authorize('ADMIN'))

router.get('/dashboard', getDashboard)
router.get('/users', validateQuery(listUsersQuerySchema), listUsers)
router.post('/users', validate(createUserSchema), addUser)
router.get('/users/:id', validateParams(idParamsSchema), getUser)
router.get('/stores', validateQuery(listStoresQuerySchema), listStores)
router.post('/stores', validate(createStoreSchema), addStore)

export default router
