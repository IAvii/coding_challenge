import api from './client.js'

export function getDashboard() {
  return api.get('/admin/dashboard').then((response) => response.data)
}

export function getUsers(params) {
  return api.get('/admin/users', { params }).then((response) => response.data)
}

export function getUser(id) {
  return api.get(`/admin/users/${id}`).then((response) => response.data)
}

export function createUser(payload) {
  return api.post('/admin/users', payload).then((response) => response.data)
}

export function getStores(params) {
  return api.get('/admin/stores', { params }).then((response) => response.data)
}

export function createStore(payload) {
  return api.post('/admin/stores', payload).then((response) => response.data)
}
