import api from './client.js'

export function getOwnerDashboard() {
  return api.get('/owner/dashboard').then((response) => response.data)
}
