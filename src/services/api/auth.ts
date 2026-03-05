import apiClient from './client'
import type { LoginRequest, RegisterRequest, AuthResponse } from '@/types/auth'

export const authService = {
  // 用户注册
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    return apiClient.post('/auth/register', data)
  },

  // 用户登录
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    return apiClient.post('/auth/login', data)
  },

  // 用户登出
  logout: async (): Promise<void> => {
    return apiClient.post('/auth/logout')
  },
}
