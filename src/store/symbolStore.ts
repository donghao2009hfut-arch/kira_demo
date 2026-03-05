import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { message } from 'antd'
import { symbolService } from '@/services/api/symbol'
import { useLocaleStore } from '@/store/localeStore'
import type { Symbol } from '@/types/symbol'

interface SymbolState {
  allSymbols: Symbol[]
  favoriteSymbolIds: string[]
  loading: boolean
  fetchAllSymbols: () => Promise<void>
  toggleFavorite: (symbolId: string) => void
  isFavorite: (symbolId: string) => boolean
}

export const useSymbolStore = create<SymbolState>()(
  persist(
    (set, get) => ({
      allSymbols: [],
      favoriteSymbolIds: [],
      loading: false,

      // 获取所有标的（通过 MSW Mock API）
      fetchAllSymbols: async () => {
        set({ loading: true })
        try {
          const symbols = await symbolService.getAll()
          set({ allSymbols: symbols, loading: false })
        } catch (error) {
          set({ loading: false })
          message.error('加载标的列表失败')
        }
      },

      // 切换收藏状态
      toggleFavorite: (symbolId: string) => {
        set((state) => {
          const isFavorited = state.favoriteSymbolIds.includes(symbolId)
          const newFavorites = isFavorited
            ? state.favoriteSymbolIds.filter((id) => id !== symbolId)
            : [...state.favoriteSymbolIds, symbolId]
          const { t } = useLocaleStore.getState()
          message.success(isFavorited ? t('followRemoved') : t('followAdded'))
          return { favoriteSymbolIds: newFavorites }
        })
      },

      // 检查是否已收藏
      isFavorite: (symbolId: string) => {
        return get().favoriteSymbolIds.includes(symbolId)
      },
    }),
    {
      name: 'symbol-storage',
      partialize: (state) => ({
        favoriteSymbolIds: state.favoriteSymbolIds,
      }),
    }
  )
)
