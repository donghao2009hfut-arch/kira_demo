# NFR 设计模式

本文档定义了实现非功能需求的具体设计模式和实现策略。

---

## 1. 性能优化模式

### 1.1 代码分割模式（Code Splitting）

**目标**: 减少首屏加载时间，实现按需加载

**实现策略**:

```typescript
// 路由级别的代码分割
import { lazy, Suspense } from 'react'

// 懒加载页面组件
const LoginPage = lazy(() => import('./pages/auth/LoginPage'))
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'))
const DashboardPage = lazy(() => import('./pages/dashboard/DashboardPage'))
const PortfolioDetailPage = lazy(() => import('./pages/portfolio/PortfolioDetailPage'))

// 在路由中使用 Suspense
<Suspense fallback={<Loading />}>
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    {/* ... */}
  </Routes>
</Suspense>
```

**优势**:
- 首屏只加载必要代码
- 路由切换时按需加载
- Vite 自动处理代码分割

---

### 1.2 组件优化模式（Component Optimization）

**目标**: 避免不必要的组件重新渲染

**实现策略**:

```typescript
// 1. 使用 React.memo 包裹纯展示组件
export const PortfolioCard = React.memo<PortfolioCardProps>(({ portfolio, onView }) => {
  // 组件实现
})

// 2. 使用 useMemo 缓存计算结果
const sortedSymbols = useMemo(() => {
  return symbols.sort((a, b) => b.changePercent - a.changePercent)
}, [symbols])

// 3. 使用 useCallback 缓存回调函数
const handleDelete = useCallback((id: string) => {
  deletePortfolio(id)
}, [deletePortfolio])

// 4. Zustand 选择器优化
// 只订阅需要的状态，避免订阅整个 store
const portfolios = usePortfolioStore(state => state.portfolios)
const loading = usePortfolioStore(state => state.loading)
```

**优势**:
- 减少不必要的渲染
- 提升列表性能
- 优化内存使用

---

### 1.3 列表渲染优化模式

**目标**: 优化大列表渲染性能

**实现策略**:

```typescript
// 1. 为列表项提供稳定的 key
{portfolios.map(portfolio => (
  <PortfolioCard
    key={portfolio.id}  // 使用稳定的 ID 作为 key
    portfolio={portfolio}
  />
))}

// 2. 使用 Ant Design Table 的优化特性
<Table
  dataSource={symbols}
  rowKey="id"  // 指定唯一 key
  pagination={false}  // 小数据量不分页
  // 如果数据量大，可以启用虚拟滚动
  // virtual
/>

// 3. 条件渲染优化
{loading ? (
  <Spin />
) : portfolios.length === 0 ? (
  <Empty />
) : (
  <PortfolioList portfolios={portfolios} />
)}
```

**优势**:
- 提升列表渲染速度
- 减少 DOM 操作
- 支持大数据量（可选虚拟滚动）

---

### 1.4 实时数据更新模式

**目标**: 高效实现价格实时更新

**实现策略**:

```typescript
// 在 symbolStore 中实现
export const useSymbolStore = create<SymbolState>((set, get) => ({
  priceUpdateInterval: null,
  
  // 开始价格更新
  startPriceUpdate: (portfolioId) => {
    // 清除旧的定时器
    const oldInterval = get().priceUpdateInterval
    if (oldInterval) clearInterval(oldInterval)
    
    // 创建新的定时器
    const interval = setInterval(() => {
      get().updatePrices(portfolioId)
    }, 3000)  // 每 3 秒更新
    
    set({ priceUpdateInterval: interval })
  },
  
  // 停止价格更新
  stopPriceUpdate: () => {
    const interval = get().priceUpdateInterval
    if (interval) {
      clearInterval(interval)
      set({ priceUpdateInterval: null })
    }
  },
  
  // 更新价格（模拟）
  updatePrices: (portfolioId) => {
    set((state) => {
      const symbols = state.portfolioSymbols[portfolioId]
      if (!symbols) return state
      
      // 只更新变化的数据
      const updatedSymbols = symbols.map(symbol => ({
        ...symbol,
        price: symbol.price * (1 + (Math.random() - 0.5) * 0.04),
        // 计算涨跌
      }))
      
      return {
        portfolioSymbols: {
          ...state.portfolioSymbols,
          [portfolioId]: updatedSymbols
        }
      }
    })
  }
}))

// 在组件中使用
useEffect(() => {
  startPriceUpdate(portfolioId)
  return () => stopPriceUpdate()  // 组件卸载时清理
}, [portfolioId])
```

**优势**:
- 自动管理定时器生命周期
- 避免内存泄漏
- 性能影响最小

---

## 2. 错误处理模式

### 2.1 全局错误边界模式（Error Boundary）

**目标**: 捕获组件树中的 JavaScript 错误

**实现策略**:

```typescript
// ErrorBoundary 类组件
class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: undefined }
  }
  
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }
  
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    // 记录错误到控制台或错误监控服务
    console.error('ErrorBoundary caught:', error, errorInfo)
  }
  
  handleReset = (): void => {
    this.setState({ hasError: false, error: undefined })
    window.location.href = '/'  // 重置到首页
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

// 在 App 中使用
<ErrorBoundary>
  <BrowserRouter>
    <Routes>{/* ... */}</Routes>
  </BrowserRouter>
</ErrorBoundary>
```

**优势**:
- 防止整个应用崩溃
- 提供友好的错误页面
- 记录错误信息便于调试

---

### 2.2 API 错误处理模式

**目标**: 统一处理所有 API 错误

**实现策略**:

```typescript
// 1. axios 响应拦截器
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    handleApiError(error)
    return Promise.reject(error)
  }
)

// 2. 统一错误处理函数
export const handleApiError = (error: any): void => {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status
    const message = error.response?.data?.message || '请求失败'
    
    switch (status) {
      case 400:
        notification.error({
          message: '请求错误',
          description: message,
          duration: 3
        })
        break
      case 401:
        notification.error({
          message: '未授权',
          description: '请重新登录',
          duration: 3
        })
        // 清除认证信息
        useAuthStore.getState().logout()
        window.location.href = '/login'
        break
      case 404:
        message.error('资源不存在')
        break
      case 500:
        notification.error({
          message: '服务器错误',
          description: '请稍后重试',
          duration: 3
        })
        break
      default:
        message.error(message)
    }
  } else {
    message.error('网络连接失败，请检查网络')
  }
  
  console.error('API Error:', error)
}

// 3. 在 Store 中使用
createPortfolio: async (data) => {
  set({ loading: true })
  try {
    const portfolio = await portfolioService.create(data)
    set((state) => ({
      portfolios: [...state.portfolios, portfolio],
      loading: false
    }))
    message.success('创建组合成功')
  } catch (error) {
    set({ loading: false })
    // 错误已在拦截器中处理
    throw error
  }
}
```

**优势**:
- 统一的错误处理逻辑
- 友好的用户提示
- 自动处理认证失效

---

### 2.3 表单验证错误模式

**目标**: 实时显示表单验证错误

**实现策略**:

```typescript
// 使用 Ant Design Form 的验证规则
<Form
  form={form}
  onFinish={handleSubmit}
>
  <Form.Item
    name="username"
    label="用户名"
    rules={[
      { required: true, message: '请输入用户名' },
      { min: 3, message: '用户名至少 3 个字符' },
      { max: 20, message: '用户名最多 20 个字符' },
      {
        pattern: /^[a-zA-Z0-9_]+$/,
        message: '用户名只能包含字母、数字和下划线'
      }
    ]}
  >
    <Input placeholder="请输入用户名" />
  </Form.Item>
  
  <Form.Item
    name="password"
    label="密码"
    rules={[
      { required: true, message: '请输入密码' },
      { min: 6, message: '密码至少 6 位' }
    ]}
  >
    <Input.Password placeholder="请输入密码" />
  </Form.Item>
</Form>
```

**优势**:
- 实时验证反馈
- 清晰的错误提示
- 防止无效提交

---

## 3. 安全性模式

### 3.1 认证流程模式

**目标**: 实现安全的用户认证

**实现策略**:

```typescript
// 1. 登录流程
login: async (username, password) => {
  set({ loading: true })
  try {
    // 调用登录 API
    const response = await authService.login({ username, password })
    
    // 存储用户信息和 Token
    set({
      user: response.user,
      token: response.token,
      isAuthenticated: true,
      loading: false
    })
    
    // Zustand persist 自动持久化到 localStorage
    message.success('登录成功')
  } catch (error) {
    set({ loading: false })
    throw error
  }
}

// 2. 登出流程
logout: () => {
  set({
    user: null,
    token: null,
    isAuthenticated: false
  })
  // 清除 localStorage
  localStorage.removeItem('auth-storage')
  message.success('已登出')
}

// 3. Token 自动添加到请求头
apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

**优势**:
- 自动管理 Token
- 统一的认证流程
- 安全的状态管理

---

### 3.2 路由守卫模式

**目标**: 保护需要认证的路由

**实现策略**:

```typescript
// ProtectedRoute 组件
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated)
  
  if (!isAuthenticated) {
    // 未认证，重定向到登录页
    return <Navigate to="/login" replace />
  }
  
  // 已认证，渲染子组件
  return <>{children}</>
}

// 在路由中使用
<Routes>
  {/* 公开路由 */}
  <Route path="/login" element={<LoginPage />} />
  <Route path="/register" element={<RegisterPage />} />
  
  {/* 受保护路由 */}
  <Route
    path="/"
    element={
      <ProtectedRoute>
        <Layout>
          <DashboardPage />
        </Layout>
      </ProtectedRoute>
    }
  />
</Routes>
```

**优势**:
- 自动检查认证状态
- 防止未授权访问
- 简洁的路由配置

---

### 3.3 XSS 防护模式

**目标**: 防止跨站脚本攻击

**实现策略**:

```typescript
// 1. 依赖 React 的默认转义
// React 自动转义所有输出
<div>{userInput}</div>  // 安全，自动转义

// 2. 避免使用 dangerouslySetInnerHTML
// 不要这样做：
// <div dangerouslySetInnerHTML={{ __html: userInput }} />

// 3. 验证和清理用户输入
const sanitizeInput = (input: string): string => {
  // 移除 HTML 标签
  return input.replace(/<[^>]*>/g, '')
}

// 4. 使用 Ant Design 组件的内置保护
<Input
  value={value}
  onChange={(e) => setValue(e.target.value)}
  maxLength={100}  // 限制长度
/>
```

**优势**:
- React 默认防护
- 简单有效
- 无需额外库

---

## 4. 状态管理模式

### 4.1 Store 架构模式

**目标**: 清晰的状态管理架构

**实现策略**:

```typescript
// 按功能模块划分 Store
// 1. authStore - 认证状态
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: async (username, password) => { /* ... */ },
      logout: () => { /* ... */ }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
)

// 2. portfolioStore - 组合管理
export const usePortfolioStore = create<PortfolioState>((set) => ({
  portfolios: [],
  loading: false,
  fetchPortfolios: async () => { /* ... */ },
  createPortfolio: async (data) => { /* ... */ }
}))

// 3. symbolStore - 标的管理
export const useSymbolStore = create<SymbolState>((set) => ({
  portfolioSymbols: {},
  loading: false,
  fetchSymbols: async (portfolioId) => { /* ... */ },
  startPriceUpdate: (portfolioId) => { /* ... */ }
}))
```

**优势**:
- 职责清晰
- 易于维护
- 独立测试

---

### 4.2 状态持久化模式

**目标**: 页面刷新后保持状态

**实现策略**:

```typescript
// 使用 Zustand persist 中间件
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      // Store 定义
    }),
    {
      name: 'auth-storage',  // localStorage key
      partialize: (state) => ({
        // 只持久化需要的状态
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
)

// 应用启动时自动恢复状态
// Zustand persist 自动处理
```

**优势**:
- 自动持久化
- 选择性存储
- 无需手动管理

---

### 4.3 异步操作模式

**目标**: 优雅处理异步操作

**实现策略**:

```typescript
// 标准异步操作模式
fetchPortfolios: async () => {
  // 1. 设置加载状态
  set({ loading: true })
  
  try {
    // 2. 调用 API
    const portfolios = await portfolioService.getAll()
    
    // 3. 更新状态
    set({ portfolios, loading: false })
  } catch (error) {
    // 4. 错误处理
    set({ loading: false })
    // 错误已在拦截器中处理
    throw error
  }
}

// 在组件中使用
const { portfolios, loading, fetchPortfolios } = usePortfolioStore()

useEffect(() => {
  fetchPortfolios()
}, [])

// 显示加载状态
if (loading) return <Spin />
```

**优势**:
- 统一的加载状态管理
- 清晰的错误处理
- 良好的用户体验

---

## 5. 用户体验模式

### 5.1 加载状态模式

**目标**: 提供清晰的加载反馈

**实现策略**:

```typescript
// 1. 全局加载
{loading && <Spin size="large" />}

// 2. 按钮加载
<Button
  type="primary"
  loading={loading}
  onClick={handleSubmit}
>
  提交
</Button>

// 3. 局部加载（Skeleton）
{loading ? (
  <Skeleton active paragraph={{ rows: 4 }} />
) : (
  <PortfolioList portfolios={portfolios} />
)}

// 4. 表格加载
<Table
  dataSource={symbols}
  loading={loading}
  columns={columns}
/>
```

**优势**:
- 多层次的加载反馈
- 提升用户体验
- 减少用户焦虑

---

### 5.2 动画效果模式

**目标**: 提供视觉反馈

**实现策略**:

```typescript
// 1. 价格变动动画
const SymbolRow: React.FC<SymbolRowProps> = ({ symbol }) => {
  const [animation, setAnimation] = useState<'up' | 'down' | null>(null)
  const prevPrice = useRef(symbol.price)
  
  useEffect(() => {
    if (symbol.price > prevPrice.current) {
      setAnimation('up')
    } else if (symbol.price < prevPrice.current) {
      setAnimation('down')
    }
    
    prevPrice.current = symbol.price
    
    // 300ms 后清除动画
    const timer = setTimeout(() => setAnimation(null), 300)
    return () => clearTimeout(timer)
  }, [symbol.price])
  
  return (
    <span
      className={animation === 'up' ? 'price-up' : animation === 'down' ? 'price-down' : ''}
      style={{
        color: symbol.changePercent >= 0 ? '#cf1322' : '#3f8600',
        transition: 'background-color 300ms'
      }}
    >
      ${symbol.price.toFixed(2)}
    </span>
  )
}

// CSS
.price-up {
  background-color: rgba(207, 19, 34, 0.1);
}

.price-down {
  background-color: rgba(63, 134, 0, 0.1);
}
```

**优势**:
- 视觉反馈明确
- 性能影响小
- 提升用户体验

---

### 5.3 操作确认模式

**目标**: 防止误操作

**实现策略**:

```typescript
// 使用 Ant Design Modal.confirm
const handleDelete = (portfolioId: string) => {
  Modal.confirm({
    title: '确认删除',
    content: '确定要删除这个组合吗？删除后无法恢复。',
    okText: '确定',
    cancelText: '取消',
    okType: 'danger',
    onOk: async () => {
      try {
        await deletePortfolio(portfolioId)
        message.success('删除成功')
      } catch (error) {
        // 错误已处理
      }
    }
  })
}
```

**优势**:
- 防止误操作
- 清晰的确认流程
- 友好的用户体验

---

## 6. 响应式设计模式

### 6.1 响应式布局模式

**目标**: 适配不同屏幕尺寸

**实现策略**:

```typescript
// 使用 Ant Design Grid 系统
<Row gutter={[16, 16]}>
  {portfolios.map(portfolio => (
    <Col
      key={portfolio.id}
      xs={24}    // 移动端：1 列
      sm={12}    // 平板：2 列
      md={8}     // 桌面：3 列
      lg={6}     // 大屏：4 列
    >
      <PortfolioCard portfolio={portfolio} />
    </Col>
  ))}
</Row>

// 使用媒体查询
const isMobile = useMediaQuery({ maxWidth: 768 })

{isMobile ? (
  <MobileLayout />
) : (
  <DesktopLayout />
)}
```

**优势**:
- 自动适配屏幕
- 良好的移动端体验
- 统一的响应式规则

---

## 7. Mock API 模式

### 7.1 MSW Handler 模式

**目标**: 真实模拟 API 行为

**实现策略**:

```typescript
// handlers/auth.ts
export const authHandlers = [
  rest.post('/api/auth/login', async (req, res, ctx) => {
    const { username, password } = await req.json()
    
    // 查找用户
    const user = mockUsers.find(
      u => u.username === username && u.password === password
    )
    
    if (!user) {
      return res(
        ctx.status(401),
        ctx.json({ message: '用户名或密码错误' })
      )
    }
    
    // 生成 Token
    const token = `mock-token-${user.id}`
    
    return res(
      ctx.status(200),
      ctx.json({
        user: { ...user, password: undefined },
        token
      })
    )
  })
]

// browser.ts
export const worker = setupWorker(
  ...authHandlers,
  ...portfolioHandlers,
  ...symbolHandlers
)

// main.tsx
if (import.meta.env.DEV) {
  worker.start()
}
```

**优势**:
- 真实的网络请求模拟
- 无需修改业务代码
- 易于切换到真实 API

---

## 设计模式总结

### 核心模式
1. **代码分割** - 提升加载性能
2. **错误边界** - 提升应用稳定性
3. **统一错误处理** - 提升用户体验
4. **路由守卫** - 保护应用安全
5. **状态持久化** - 提升用户体验

### 优化模式
1. **组件优化** - React.memo、useMemo、useCallback
2. **列表优化** - 稳定 key、条件渲染
3. **加载状态** - 多层次反馈
4. **动画效果** - 视觉反馈

### 安全模式
1. **JWT 认证** - Token 管理
2. **XSS 防护** - React 默认转义
3. **表单验证** - 实时验证

所有模式都基于 NFR 需求，确保应用的性能、安全性和用户体验。
