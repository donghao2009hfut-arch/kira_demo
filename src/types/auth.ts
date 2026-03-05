// 用户类型
export interface User {
  id: string
  email: string
  createdAt: string
}

// 登录请求
export interface LoginRequest {
  email: string
  password: string
}

// 注册请求
export interface RegisterRequest {
  email: string
  password: string
}

// 认证响应
export interface AuthResponse {
  user: User
  token: string
}
