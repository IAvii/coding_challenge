import api from './client.js'

export function login(payload) {
  return api.post('/auth/login', payload).then((response) => response.data)
}

export function register(payload) {
  return api.post('/auth/register', payload).then((response) => response.data)
}

export function changePassword(payload) {
  return api.patch('/auth/password', payload).then((response) => response.data)
}
