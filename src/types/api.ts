// API 响应基础类型
export interface ApiResponse<T = unknown> {
  success: boolean
  data: T
  message?: string
}

// API 错误类型
export interface ApiError {
  message: string
  code?: string
  status?: number
}
