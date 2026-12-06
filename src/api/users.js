import { request } from './http'

// Ответ API содержит много лишнего (address, geo, phone...).
// В приложении используем только нужные поля.
function mapUser(apiUser) {
  return {
    id: apiUser.id,
    name: apiUser.name,
    username: apiUser.username,
    email: apiUser.email,
    company: apiUser.company.name,
  }
}

export async function fetchUsers() {
  const data = await request('/users')
  return data.map(mapUser)
}
