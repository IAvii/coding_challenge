import * as storeService from '../services/store.service.js'

export async function listStores(req, res) {
  res.json(await storeService.listStores(req.user.id, req.validatedQuery))
}

export async function saveRating(req, res) {
  res.json(await storeService.saveRating(req.user.id, req.validatedParams.id, req.body.value))
}
