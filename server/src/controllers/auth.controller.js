import { changePassword, loginUser, publicUser, registerUser } from '../services/auth.service.js'

export async function register(req, res) {
  const result = await registerUser(req.body)
  res.status(201).json(result)
}

export async function login(req, res) {
  const result = await loginUser(req.body)
  res.json(result)
}

export function me(req, res) {
  res.json({ user: publicUser(req.user) })
}

export async function updatePassword(req, res) {
  const result = await changePassword(req.user.id, req.body)
  res.json(result)
}
