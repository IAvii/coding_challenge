import api from './client.js'

export function getStores(params) {
  return api.get('/stores', { params }).then((response) => response.data)
}

export function saveRating(storeId, value) {
  return api.put(`/stores/${storeId}/rating`, { value }).then((response) => response.data)
}
