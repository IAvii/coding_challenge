import * as adminService from '../services/admin.service.js'

export async function getDashboard(req, res) {
  res.json(await adminService.getDashboard())
}

export async function listUsers(req, res) {
  res.json(await adminService.listUsers(req.validatedQuery))
}

export async function addUser(req, res) {
  res.status(201).json(await adminService.createUser(req.body))
}

export async function getUser(req, res) {
  res.json(await adminService.getUser(req.validatedParams.id))
}

export async function listStores(req, res) {
  res.json(await adminService.listStores(req.validatedQuery))
}

export async function addStore(req, res) {
  res.status(201).json(await adminService.createStore(req.body))
}
