import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ConfigProvider, theme } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import enUS from 'antd/locale/en_US'
import { ErrorBoundary } from './components/common/ErrorBoundary'
import { ProtectedRoute } from './components/common/ProtectedRoute'
import { useThemeStore } from './store/themeStore'
import { useLocaleStore } from './store/localeStore'
import { useEffect } from 'react'

// 懒加载页面组件
import { lazy, Suspense } from 'react'
import { Loading } from './components/common/Loading'

const LoginPage = lazy(() => import('./pages/auth/LoginPage'))
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'))
const SymbolListPage = lazy(() => import('./pages/symbols/SymbolListPage'))
const SymbolDetailPage = lazy(() => import('./pages/symbols/SymbolDetailPage'))

function App() {
  const { isDark } = useThemeStore()
  const { locale } = useLocaleStore()

  // 同步 data-theme 属性到 body，供 CSS 变量使用
  useEffect(() => {
    document.body.setAttribute('data-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <ConfigProvider
      locale={locale === 'en' ? enUS : zhCN}
      theme={{
        algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: '#1677ff',
          borderRadius: 6,
        },
      }}
    >
      <ErrorBoundary>
        <BrowserRouter>
          <Suspense fallback={<Loading />}>
            <Routes>
              {/* 公开路由 */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* 受保护路由 */}
              <Route
                path="/symbols"
                element={
                  <ProtectedRoute>
                    <SymbolListPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/symbols/:id"
                element={
                  <ProtectedRoute>
                    <SymbolDetailPage />
                  </ProtectedRoute>
                }
              />

              {/* 默认重定向到标的市场 */}
              <Route path="/" element={<Navigate to="/symbols" replace />} />
              <Route path="*" element={<Navigate to="/symbols" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </ErrorBoundary>
    </ConfigProvider>
  )
}

export default App
