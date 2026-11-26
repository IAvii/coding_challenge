import api from './client.js'

export function getOwnerDashboard(params) {
  return api.get('/owner/dashboard', { params }).then((response) => response.data)
}
