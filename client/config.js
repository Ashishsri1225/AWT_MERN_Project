const rawApiUrl = process.env.REACT_APP_API_URL || ''

export const API_URL = rawApiUrl.replace(/\/+$/, '')

export const apiUrl = (path) => {
  if (!path) return API_URL
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${API_URL}${normalizedPath}`
}
