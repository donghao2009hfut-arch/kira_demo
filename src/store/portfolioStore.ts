import { create } from 'zustand'
import { message } from 'antd'
import { portfolioService } from '@/services/api/portfolio'
import type { Portfolio, CreatePortfolioRequest, UpdatePortfolioRequest } from '@/types/portfolio'

interface PortfolioState {
  portfolios: Portfolio[]
  currentPortfolio: Portfolio | null
  loading: boolean
  fetchPortfolios: () => Promise<void>
  fetchPortfolioById: (id: string) => Promise<void>
  createPortfolio: (data: CreatePortfolioRequest) => Promise<void>
  updatePortfolio: (id: string, data: UpdatePortfolioRequest) => Promise<void>
  deletePortfolio: (id: string) => Promise<void>
  setCurrentPortfolio: (portfolio: Portfolio | null) => void
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  portfolios: [],
  currentPortfolio: null,
  loading: false,

  fetchPortfolios: async () => {
    set({ loading: true })
    try {
      const portfolios = await portfolioService.getAll()
      set({ portfolios, loading: false })
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  fetchPortfolioById: async (id: string) => {
    set({ loading: true })
    try {
      const portfolio = await portfolioService.getById(id)
      set({ currentPortfolio: portfolio, loading: false })
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  createPortfolio: async (data: CreatePortfolioRequest) => {
    set({ loading: true })
    try {
      const newPortfolio = await portfolioService.create(data)
      set((state: PortfolioState) => ({
        portfolios: [...state.portfolios, newPortfolio],
        loading: false,
      }))
      message.success('创建组合成功')
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  updatePortfolio: async (id: string, data: UpdatePortfolioRequest) => {
    set({ loading: true })
    try {
      const updatedPortfolio = await portfolioService.update(id, data)
      set((state: PortfolioState) => ({
        portfolios: state.portfolios.map((p: Portfolio) => (p.id === id ? updatedPortfolio : p)),
        currentPortfolio:
          state.currentPortfolio?.id === id ? updatedPortfolio : state.currentPortfolio,
        loading: false,
      }))
      message.success('更新组合成功')
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  deletePortfolio: async (id: string) => {
    set({ loading: true })
    try {
      await portfolioService.delete(id)
      set((state: PortfolioState) => ({
        portfolios: state.portfolios.filter((p: Portfolio) => p.id !== id),
        currentPortfolio: state.currentPortfolio?.id === id ? null : state.currentPortfolio,
        loading: false,
      }))
      message.success('删除组合成功')
    } catch (error) {
      set({ loading: false })
      throw error
    }
  },

  setCurrentPortfolio: (portfolio: Portfolio | null) => set({ currentPortfolio: portfolio }),
}))
