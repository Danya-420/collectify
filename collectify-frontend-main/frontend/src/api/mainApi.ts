import { API_BASE_URL } from './config'

interface RequestOptions {
  method: string
  body?: unknown
  headers?: Record<string, string>
}

async function request(endpoint: string, options: RequestOptions) {
  const url = `${API_BASE_URL}${endpoint}`
  
  const config: RequestInit = {
    method: options.method,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  }

  if (options.body) {
    config.body = JSON.stringify(options.body)
  }

  console.log('API Request:', {
    url,
    method: options.method,
    headers: config.headers,
    body: options.body,
  })

  try {
    const response = await fetch(url, config)
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    
    console.log('API Response:', {
      url,
      status: response.status,
      data,
    })

    return data
  } catch (error) {
    console.error('API Error:', {
      url,
      error: error instanceof Error ? error.message : 'Unknown error',
    })
    throw error
  }
}

export default request