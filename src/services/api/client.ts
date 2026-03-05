import axios from 'axios'
import { message } from 'antd'

// 创建 axios 实例
const apiClient = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器 - 添加 Token
apiClient.interceptors.request.use(
  (config) => {
    // 从 localStorage 获取 token
    const authStorage = localStorage.getItem('auth-storage')
    if (authStorage) {
      try {
        const { state } = JSON.parse(authStorage)
        if (state?.token) {
          config.headers.Authorization = `Bearer ${state.token}`
        }
      } catch (error) {
        console.error('解析 token 失败:', error)
      }
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器 - 统一错误处理
apiClient.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status
      const errorMessage = error.response?.data?.message || '请求失败'

      switch (status) {
        case 400:
          message.error(errorMessage)
          break
        case 401:
          message.error('未授权，请重新登录')
          // 清除认证信息
          localStorage.removeItem('auth-storage')
          window.location.href = '/login'
          break
        case 404:
          message.error('资源不存在')
          break
        case 500:
          message.error('服务器错误，请稍后重试')
          break
        default:
          message.error(errorMessage)
      }
    } else {
      message.error('网络连接失败，请检查网络')
    }

    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

export default apiClient
