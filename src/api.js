import axios from 'axios'

const BASE = import.meta.env.VITE_API_BASE_URL

export const api = axios.create({ baseURL: BASE })

export const donorsApi = {
  list: (bloodGroup) => api.get(`/donor-service/api/donors${bloodGroup ? '?bloodGroup='+encodeURIComponent(bloodGroup) : ''}`),
  get: (id) => api.get(`/donor-service/api/donors/${id}`),
  create: (d) => api.post('/donor-service/api/donors', d),
  update: (id, d) => api.put(`/donor-service/api/donors/${id}`, d),
  remove: (id) => api.delete(`/donor-service/api/donors/${id}`),
}

export const requestsApi = {
  list: (bloodGroup) => api.get(`/blood-request-service/api/requests${bloodGroup ? '?bloodGroup='+encodeURIComponent(bloodGroup) : ''}`),
  get: (id) => api.get(`/blood-request-service/api/requests/${id}`),
  create: (r) => api.post('/blood-request-service/api/requests', r),
  update: (id, r) => api.put(`/blood-request-service/api/requests/${id}`, r),
  remove: (id) => api.delete(`/blood-request-service/api/requests/${id}`),
}

export const donationsApi = {
  list: (donorId) => api.get(`/donation-service/api/donations${donorId ? '?donorId='+encodeURIComponent(donorId) : ''}`),
  get: (id) => api.get(`/donation-service/api/donations/${id}`),
  create: (d) => api.post('/donation-service/api/donations', d),
  update: (id, d) => api.put(`/donation-service/api/donations/${id}`, d),
  remove: (id) => api.delete(`/donation-service/api/donations/${id}`),
}

export default api
