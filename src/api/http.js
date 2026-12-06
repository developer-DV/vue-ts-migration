const BASE_URL = 'https://jsonplaceholder.typicode.com'

export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.name = 'HttpError'
    this.status = status
  }
}

export async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  if (!response.ok) {
    throw new HttpError(response.status, `Запрос ${path} завершился с ошибкой ${response.status}`)
  }

  return response.json()
}
