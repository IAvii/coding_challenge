import * as ownerService from '../services/owner.service.js'

export async function getDashboard(req, res) {
  res.json(await ownerService.getDashboard(req.user.id, req.validatedQuery))
}
