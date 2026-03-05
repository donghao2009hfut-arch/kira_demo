import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { locales, type Locale, type LocaleKeys } from '@/i18n/locales'

interface LocaleState {
  locale: Locale
  t: (key: LocaleKeys) => string
  toggle: () => void
}

export const useLocaleStore = create<LocaleState>()(
  persist(
    (set, get) => ({
      locale: 'zh',

      // 翻译函数
      t: (key: LocaleKeys) => locales[get().locale][key],

      // 切换语言
      toggle: () =>
        set((state) => ({ locale: state.locale === 'zh' ? 'en' : 'zh' })),
    }),
    { name: 'locale-storage' }
  )
)
