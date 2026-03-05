import apiClient from './client'
import type {
  Portfolio,
  CreatePortfolioRequest,
  UpdatePortfolioRequest,
} from '@/types/portfolio'

export const portfolioService = {
  // 获取所有组合
  getAll: async (): Promise<Portfolio[]> => {
    return apiClient.get('/portfolios')
  },

  // 获取单个组合
  getById: async (id: string): Promise<Portfolio> => {
    return apiClient.get(`/portfolios/${id}`)
  },

  // 创建组合
  create: async (data: CreatePortfolioRequest): Promise<Portfolio> => {
    return apiClient.post('/portfolios', data)
  },

  // 更新组合
  update: async (id: string, data: UpdatePortfolioRequest): Promise<Portfolio> => {
    return apiClient.put(`/portfolios/${id}`, data)
  },

  // 删除组合
  delete: async (id: string): Promise<void> => {
    return apiClient.delete(`/portfolios/${id}`)
  },
}
