export type Role = 'FREELANCER' | 'CUSTOMER' | 'ADMIN'

export interface User {
  email: string
  role?: Role
  id?: number
}

export interface AuthResponse {
  token: string
}

export interface Profession {
  id: number
  name: string
  description: string
}

export interface Tag {
  id: number
  name: string
  description: string
}

export interface Order {
  id: number
  title: string
  description: string
  budget: number | null
  status: 'PUBLISHED' | 'DRAFT' | 'CLOSED' | 'CANCELLED'
  createdAt: string
  deadline: string | null
  profession: Profession
  tags: Tag[]
  customerUserId?: number
}

export interface FreelancerProfile {
  id: number
  displayName: string
  bio: string
  profession: Profession | null
  tags: Tag[]
}
