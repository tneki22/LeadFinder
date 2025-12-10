export interface User {
  email: string;
  role: 'FREELANCER' | 'CUSTOMER' | 'ADMIN';
}

export interface AuthResponse {
  token: string;
}

export interface Profession {
  id: number;
  name: string;
  description: string;
}

export interface Tag {
  id: number;
  name: string;
  description: string;
}

export interface Order {
  id: number;
  title: string;
  description: string;
  budget: number;
  status: 'PUBLISHED' | 'DRAFT' | 'CLOSED' | 'CANCELLED';
  createdAt: string;
  deadline: string;
  profession: Profession;
  tags: Tag[];
}

export interface FreelancerProfile {
  id: number;
  displayName: string;
  bio: string;
  profession: Profession;
  tags: Tag[];
}
