const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api'
const TOKEN_KEY = 'tickets_token'

export interface HttpOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  headers?: Record<string, string>
  body?: unknown
}

export async function http<T>(path: string, options: HttpOptions = {}) {
  const token = localStorage.getItem(TOKEN_KEY)
  const { method = 'GET', headers = {}, body } = options

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body != null ? JSON.stringify(body) : undefined,
  })

  if (response.status === 401) {
    localStorage.removeItem(TOKEN_KEY)
    window.location.href = '/login'
    throw new Error('No autorizado. Por favor inicia sesión de nuevo.')
  }

  if (response.status === 204) {
    return null as T
  }

  const text = await response.text()
  const data = text ? JSON.parse(text) : null

  if (!response.ok) {
    const errorMessage = data?.message ?? response.statusText
    const errorData = data?.data

    const errorObj = {
      success: false,
      message: typeof errorMessage === 'string' ? errorMessage : 'Error en la solicitud',
      data: errorData,
    }

    throw new Error(errorObj.message)
  }

  return data as T
}

