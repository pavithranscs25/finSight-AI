export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/+$/, '')

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export function getAuthSession() {
  try {
    const stored = localStorage.getItem('finsight-auth')
    if (!stored) return null
    const session = JSON.parse(stored)
    if (!session || typeof session.token !== 'string' || !session.token) return null
    return session
  } catch {
    return null
  }
}

export function getAuthenticatedUser() {
  const session = getAuthSession()
  const user = session?.user
  if (!user || user.id === undefined || user.id === null) return null
  return user
}

function expireSession() {
  localStorage.removeItem('finsight-auth')
  window.dispatchEvent(new Event('finsight:unauthorized'))
}

export function logout() {
  expireSession()
}

function errorMessage(status) {
  if (status === 401) return 'Your session has expired. Please sign in again.'
  if (status === 403) return 'You do not have permission to access this information.'
  if (status === 404) return 'The requested finance data could not be found.'
  if (status === 400 || status === 422) return 'The request was not accepted. Check the details and try again.'
  if (status >= 500) return 'The finance service is temporarily unavailable. Please try again.'
  return 'The request could not be completed. Please try again.'
}

export async function apiRequest(path, options = {}, { preserveSessionOnUnauthorized = false } = {}) {
  const session = getAuthSession()
  if (!session) {
    window.dispatchEvent(new Event('finsight:unauthorized'))
    throw new ApiError('Please sign in to continue.', 401)
  }

  const headers = new Headers(options.headers || {})
  headers.set('Authorization', `Bearer ${session.token}`)

  const bodyIsFormData = typeof FormData !== 'undefined' && options.body instanceof FormData
  if (options.body && !bodyIsFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }
  headers.set('Accept', 'application/json')

  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
    })
  } catch {
    throw new ApiError('Unable to connect to the finance service. Check that the backend is running.')
  }

  if (response.status === 401) {
    if (!preserveSessionOnUnauthorized) expireSession()
    throw new ApiError(errorMessage(401), 401)
  }

  if (!response.ok) {
    throw new ApiError(errorMessage(response.status), response.status)
  }

  if (response.status === 204) return null

  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) return response.json()
  const text = await response.text()
  return text || null
}

export function normalizeTransaction(transaction) {
  const category = transaction.category && typeof transaction.category === 'object'
    ? transaction.category
    : null

  return {
    id: transaction.id,
    name: transaction.description,
    category: transaction.categoryName || category?.name || 'Uncategorized',
    categoryId: category?.id ?? null,
    date: transaction.transactionDate,
    amount: Number(transaction.amount) || 0,
    type: String(transaction.type || '').toLowerCase(),
  }
}

function userPath(userId, suffix = '') {
  if (userId === undefined || userId === null || userId === '') {
    throw new ApiError('Your account details are missing. Please sign in again.', 401)
  }
  return `/api/dashboard/${encodeURIComponent(userId)}${suffix}`
}

function analyticsPath(userId, suffix) {
  if (userId === undefined || userId === null || userId === '') {
    throw new ApiError('Your account details are missing. Please sign in again.', 401)
  }
  return `/api/analytics/${encodeURIComponent(userId)}${suffix}`
}

async function verifyAuthenticatedSession() {
  const user = getAuthenticatedUser()
  if (!user) {
    expireSession()
    return false
  }

  try {
    await apiRequest(userPath(user.id), {}, { preserveSessionOnUnauthorized: true })
    return true
  } catch (error) {
    if (error.status === 401) expireSession()
    return false
  }
}

export const financeApi = {
  getDashboard: userId => apiRequest(userPath(userId)),
  getRecentTransactions: userId => apiRequest(userPath(userId, '/recent')),
  getTransactions: async () => {
    const result = await apiRequest('/api/transactions')
    if (!Array.isArray(result)) throw new ApiError('The finance service returned an unexpected transaction response.')
    return result.map(normalizeTransaction)
  },
  createTransaction: transaction => apiRequest('/api/transactions', {
    method: 'POST',
    body: JSON.stringify(transaction),
  }),
  updateTransaction: (id, transaction) => apiRequest(`/api/transactions/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(transaction),
  }),
  deleteTransaction: id => apiRequest(`/api/transactions/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  }),
  importTransactions: file => {
    const body = new FormData()
    body.append('file', file)
    return apiRequest('/api/import', { method: 'POST', body })
  },
  getMonthlyAnalytics: (userId, month, year) => apiRequest(
    `${analyticsPath(userId, '/monthly')}?month=${encodeURIComponent(month)}&year=${encodeURIComponent(year)}`,
  ),
  getCategoryAnalytics: userId => apiRequest(analyticsPath(userId, '/categories')),
  getDailyAnalytics: userId => apiRequest(analyticsPath(userId, '/daily')),
  getHighestExpense: userId => apiRequest(analyticsPath(userId, '/highest-expense')),
  getInsights: async () => {
    try {
      return await apiRequest('/api/ai-insights', {}, { preserveSessionOnUnauthorized: true })
    } catch (error) {
      if (error.status !== 401) throw error

      const sessionIsValid = await verifyAuthenticatedSession()
      if (!sessionIsValid) {
        if (!getAuthSession()) throw error
        throw new ApiError('Unable to verify your session. Please retry loading AI insights.', 503)
      }

      throw new ApiError('AI insights could not be loaded, but your session is still active. Please try again.', 503)
    }
  },
}
