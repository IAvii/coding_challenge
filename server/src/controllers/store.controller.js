import * as storeService from '../services/store.service.js'

export async function listStores(req, res) {
  res.json(await storeService.listStores(req.user.id, req.validatedQuery))
}

export async function saveRating(req, res) {
  const storeId = Number(req.params.id)
  res.json(await storeService.saveRating(req.user.id, storeId, req.body.value))
}
