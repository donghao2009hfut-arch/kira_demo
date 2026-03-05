import type { User } from '@/types/auth'

// Mock 用户数据
export const mockUsers: Array<User & { password: string }> = [
  {
    id: '1',
    email: 'demo@example.com',
    password: 'password',
    createdAt: '2024-01-01T00:00:00Z',
  },
]
