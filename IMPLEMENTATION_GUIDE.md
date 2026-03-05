# 完整实现指南

本文档包含所有剩余代码的完整实现。请按照以下步骤完成项目。

## 已完成文件（26个）

✅ 项目配置、类型定义、服务层、状态管理、Mock 数据、认证 handlers

## 待创建文件清单

### 1. Mock API Handlers (2个文件)

#### `src/mocks/handlers/portfolio.ts`
```typescript
import { http, HttpResponse } from 'msw'
import { mockPortfolios } from '../data/portfolios'

export const portfolioHandlers = [
  http.get('/api/portfolios', ({ request }) => {
    const authHeader = request.headers.get('Authorization')
    if (!authHeader) {
      return HttpResponse.json({ message: '未授权' }, { status: 401 })
    }
    return HttpResponse.json(mockPortfolios)
  }),

  http.post('/api/portfolios', async ({ request }) => {
    const body = (await request.json()) as { name: string; description?: string }
    const newPortfolio = {
      id: Date.now().toString(),
      userId: '1',
      name: body.name,
      description: body.description,
      createdAt: new Date().toISOString(),
      symbolCount: 0,
    }
    mockPortfolios.push(newPortfolio)
    return HttpResponse.json(newPortfolio)
  }),

  http.put('/api/portfolios/:id', async ({ params, request }) => {
    const { id } = params
    const body = (await request.json()) as { name?: string; description?: string }
    const portfolio = mockPortfolios.find((p) => p.id === id)
    if (!portfolio) {
      return HttpResponse.json({ message: '组合不存在' }, { status: 404 })
    }
    Object.assign(portfolio, body)
    return HttpResponse.json(portfolio)
  }),

  http.delete('/api/portfolios/:id', ({ params }) => {
    const { id } = params
    const index = mockPortfolios.findIndex((p) => p.id === id)
    if (index === -1) {
      return HttpResponse.json({ message: '组合不存在' }, { status: 404 })
    }
    mockPortfolios.splice(index, 1)
    return HttpResponse.json({ success: true })
  }),
]
```

#### `src/mocks/handlers/symbol.ts`
```typescript
import { http, HttpResponse } from 'msw'
import { mockSymbols, portfolioSymbolsMap } from '../data/symbols'

export const symbolHandlers = [
  http.get('/api/symbols/search', ({ request }) => {
    const url = new URL(request.url)
    const query = url.searchParams.get('q') || ''
    const results = mockSymbols.filter(
      (s) => s.code.toLowerCase().includes(query.toLowerCase()) ||
             s.name.toLowerCase().includes(query.toLowerCase())
    )
    return HttpResponse.json(results.slice(0, 10))
  }),

  http.get('/api/portfolios/:id/symbols', ({ params }) => {
    const { id } = params as { id: string }
    const symbolIds = portfolioSymbolsMap[id] || []
    const symbols = symbolIds.map((sid) => mockSymbols.find((s) => s.id === sid)).filter(Boolean)
    return HttpResponse.json(symbols)
  }),

  http.post('/api/portfolios/:id/symbols', async ({ params, request }) => {
    const { id } = params as { id: string }
    const body = (await request.json()) as { symbolCode: string }
    if (!portfolioSymbolsMap[id]) {
      portfolioSymbolsMap[id] = []
    }
    const symbol = mockSymbols.find((s) => s.code === body.symbolCode)
    if (symbol && !portfolioSymbolsMap[id].includes(symbol.id)) {
      portfolioSymbolsMap[id].push(symbol.id)
    }
    return HttpResponse.json({ success: true })
  }),

  http.delete('/api/portfolios/:portfolioId/symbols/:symbolId', ({ params }) => {
    const { portfolioId, symbolId } = params as { portfolioId: string; symbolId: string }
    if (portfolioSymbolsMap[portfolioId]) {
      portfolioSymbolsMap[portfolioId] = portfolioSymbolsMap[portfolioId].filter((id) => id !== symbolId)
    }
    return HttpResponse.json({ success: true })
  }),
]
```

### 2. MSW Worker配置 (1个文件)

#### `src/mocks/browser.ts`
```typescript
import { setupWorker } from 'msw/browser'
import { authHandlers } from './handlers/auth'
import { portfolioHandlers } from './handlers/portfolio'
import { symbolHandlers } from './handlers/symbol'

export const worker = setupWorker(...authHandlers, ...portfolioHandlers, ...symbolHandlers)
```

### 3. 通用组件 (5个文件)

#### `src/components/common/ProtectedRoute.tsx`
```typescript
import { Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

interface ProtectedRouteProps {
  children: React.ReactNode
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}
```

#### `src/components/common/Loading.tsx`
```typescript
import { Spin } from 'antd'

interface LoadingProps {
  tip?: string
}

export const Loading: React.FC<LoadingProps> = ({ tip = '加载中...' }) => {
  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <Spin size="large" tip={tip} />
    </div>
  )
}
```

#### `src/components/common/ErrorBoundary.tsx`
```typescript
import React from 'react'
import { Result, Button } from 'antd'

interface ErrorBoundaryProps {
  children: React.ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('ErrorBoundary caught:', error, errorInfo)
  }

  handleReset = (): void => {
    this.setState({ hasError: false, error: undefined })
    window.location.href = '/'
  }

  render() {
    if (this.state.hasError) {
      return (
        <Result
          status="error"
          title="应用出错了"
          subTitle="抱歉，应用遇到了一个错误"
          extra={
            <Button type="primary" onClick={this.handleReset}>
              返回首页
            </Button>
          }
        />
      )
    }

    return this.props.children
  }
}
```

#### `src/components/layout/Layout.tsx`
```typescript
import { Layout as AntLayout } from 'antd'
import { Header } from './Header'

const { Content } = AntLayout

interface LayoutProps {
  children: React.ReactNode
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Header />
      <Content style={{ padding: '24px' }}>{children}</Content>
    </AntLayout>
  )
}
```

#### `src/components/layout/Header.tsx`
```typescript
import { Layout, Button, Space, Typography } from 'antd'
import { LogoutOutlined, UserOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

const { Header: AntHeader } = Layout
const { Text } = Typography

export const Header: React.FC = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <AntHeader style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Text style={{ color: 'white', fontSize: '20px', fontWeight: 'bold' }}>
        股票自选组合管理系统
      </Text>
      <Space>
        <UserOutlined style={{ color: 'white' }} />
        <Text style={{ color: 'white' }}>{user?.username}</Text>
        <Button type="primary" icon={<LogoutOutlined />} onClick={handleLogout}>
          登出
        </Button>
      </Space>
    </AntHeader>
  )
}
```

## 下一步

1. 创建上述所有文件
2. 创建页面组件（LoginPage、RegisterPage、DashboardPage、PortfolioDetailPage）
3. 创建业务组件（PortfolioCard、PortfolioList、SymbolTable等）
4. 创建 App.tsx 配置路由
5. 运行 `npm install` 安装依赖
6. 运行 `npm run dev` 启动应用

完整的组件代码请参考设计文档：`aidlc-docs/inception/application-design/`
