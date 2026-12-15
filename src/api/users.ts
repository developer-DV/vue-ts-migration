import type { User } from '@/types'
import { request } from './http'

interface ApiUser {
  id: number
  name: string
  username: string
  email: string
  company: {
    name: string
  }
}

// Ответ API содержит много лишнего (address, geo, phone...).
// В приложении используем только нужные поля.
function mapUser(apiUser: ApiUser): User {
  return {
    id: apiUser.id,
    name: apiUser.name,
    username: apiUser.username,
    email: apiUser.email,
    company: apiUser.company.name,
  }
}

export async function fetchUsers(): Promise<User[]> {
  const data = await request<ApiUser[]>('/users')
  return data.map(mapUser)
}
