import apiClient from './client'
import type { Symbol } from '@/types/symbol'

export const symbolService = {
  // 获取所有标的
  getAll: async (): Promise<Symbol[]> => {
    return apiClient.get('/symbols')
  },

  // 搜索标的
  search: async (query: string): Promise<Symbol[]> => {
    return apiClient.get('/symbols/search', { params: { q: query } })
  },

  // 获取组合内的标的
  getByPortfolio: async (portfolioId: string): Promise<Symbol[]> => {
    return apiClient.get(`/portfolios/${portfolioId}/symbols`)
  },

  // 添加标的到组合
  addToPortfolio: async (portfolioId: string, symbolCode: string): Promise<void> => {
    return apiClient.post(`/portfolios/${portfolioId}/symbols`, { symbolCode })
  },

  // 从组合删除标的
  removeFromPortfolio: async (portfolioId: string, symbolId: string): Promise<void> => {
    return apiClient.delete(`/portfolios/${portfolioId}/symbols/${symbolId}`)
  },
}
