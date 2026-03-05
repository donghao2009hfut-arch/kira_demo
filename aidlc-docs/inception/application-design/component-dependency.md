# 组件依赖关系

本文档定义了应用中各组件、服务和 Store 之间的依赖关系和通信模式。

---

## 依赖关系矩阵

### 页面组件依赖

| 组件 | 依赖的 Store | 依赖的 Service | 依赖的组件 |
|------|-------------|---------------|-----------|
| LoginPage | authStore | authService | - |
| RegisterPage | authStore | authService | - |
| DashboardPage | portfolioStore | portfolioService | Layout, PortfolioList, PortfolioForm |
| PortfolioDetailPage | portfolioStore, symbolStore | portfolioService, symbolService | Layout, SymbolTable, SymbolSearch |

### 可复用组件依赖

| 组件 | 依赖的 Store | 依赖的 Service | 依赖的组件 |
|------|-------------|---------------|-----------|
| Layout | - | - | Header |
| Header | authStore | - | - |
| PortfolioCard | - | - | - |
| PortfolioForm | - | - | - |
| PortfolioList | - | - | PortfolioCard |
| SymbolTable | - | - | SymbolRow |
| SymbolSearch | - | symbolService | - |
| SymbolRow | - | - | - |
| ProtectedRoute | authStore | - | - |
| Loading | - | - | - |
| ErrorBoundary | - | - | - |

### Store 依赖

| Store | 依赖的 Service | 依赖的其他 Store |
|-------|---------------|-----------------|
| authStore | authService | - |
| portfolioStore | portfolioService | - |
| symbolStore | symbolService | - |

### Service 依赖

| Service | 依赖的其他 Service | 依赖的工具 |
|---------|-------------------|-----------|
| authService | - | apiClient |
| portfolioService | - | apiClient |
| symbolService | - | apiClient |
| apiClient | errorHandler | axios |

---

## 组件依赖图

```mermaid
graph TB
    subgraph "页面组件"
        LoginPage[LoginPage]
        RegisterPage[RegisterPage]
        DashboardPage[DashboardPage]
        PortfolioDetailPage[PortfolioDetailPage]
    end
    
    subgraph "布局组件"
        Layout[Layout]
        Header[Header]
    end
    
    subgraph "组合组件"
        PortfolioList[PortfolioList]
        PortfolioCard[PortfolioCard]
        PortfolioForm[PortfolioForm]
    end
    
    subgraph "标的组件"
        SymbolTable[SymbolTable]
        SymbolSearch[SymbolSearch]
        SymbolRow[SymbolRow]
    end
    
    subgraph "通用组件"
        ProtectedRoute[ProtectedRoute]
        Loading[Loading]
        ErrorBoundary[ErrorBoundary]
    end
    
    subgraph "状态管理"
        authStore[authStore]
        portfolioStore[portfolioStore]
        symbolStore[symbolStore]
    end
    
    subgraph "服务层"
        authService[authService]
        portfolioService[portfolioService]
        symbolService[symbolService]
        apiClient[apiClient]
    end
    
    subgraph "Mock API"
        MSW[MSW Handlers]
    end
    
    %% 页面组件依赖
    LoginPage --> authStore
    RegisterPage --> authStore
    DashboardPage --> portfolioStore
    DashboardPage --> Layout
    DashboardPage --> PortfolioList
    DashboardPage --> PortfolioForm
    PortfolioDetailPage --> portfolioStore
    PortfolioDetailPage --> symbolStore
    PortfolioDetailPage --> Layout
    PortfolioDetailPage --> SymbolTable
    PortfolioDetailPage --> SymbolSearch
    
    %% 布局组件依赖
    Layout --> Header
    Header --> authStore
    
    %% 组合组件依赖
    PortfolioList --> PortfolioCard
    
    %% 标的组件依赖
    SymbolTable --> SymbolRow
    SymbolSearch --> symbolService
    
    %% 通用组件依赖
    ProtectedRoute --> authStore
    
    %% Store 依赖
    authStore --> authService
    portfolioStore --> portfolioService
    symbolStore --> symbolService
    
    %% Service 依赖
    authService --> apiClient
    portfolioService --> apiClient
    symbolService --> apiClient
    
    %% API Client 依赖
    apiClient --> MSW
    
    style LoginPage fill:#E3F2FD
    style RegisterPage fill:#E3F2FD
    style DashboardPage fill:#E3F2FD
    style PortfolioDetailPage fill:#E3F2FD
    
    style Layout fill:#F3E5F5
    style Header fill:#F3E5F5
    
    style PortfolioList fill:#E8F5E9
    style PortfolioCard fill:#E8F5E9
    style PortfolioForm fill:#E8F5E9
    
    style SymbolTable fill:#FFF3E0
    style SymbolSearch fill:#FFF3E0
    style SymbolRow fill:#FFF3E0
    
    style ProtectedRoute fill:#FCE4EC
    style Loading fill:#FCE4EC
    style ErrorBoundary fill:#FCE4EC
    
    style authStore fill:#FFEBEE
    style portfolioStore fill:#FFEBEE
    style symbolStore fill:#FFEBEE
    
    style authService fill:#E0F2F1
    style portfolioService fill:#E0F2F1
    style symbolService fill:#E0F2F1
    style apiClient fill:#E0F2F1
    
    style MSW fill:#F1F8E9
```

---

## 数据流图

### 用户认证流程

```mermaid
sequenceDiagram
    participant User
    participant LoginPage
    participant authStore
    participant authService
    participant apiClient
    participant MSW
    participant localStorage
    
    User->>LoginPage: 输入用户名和密码
    LoginPage->>authStore: login(username, password)
    authStore->>authService: login(credentials)
    authService->>apiClient: POST /api/auth/login
    apiClient->>MSW: HTTP Request
    MSW->>MSW: 验证用户名和密码
    MSW-->>apiClient: 返回 user + token
    apiClient-->>authService: 返回响应
    authService-->>authStore: 返回 AuthResponse
    authStore->>authStore: 更新状态
    authStore->>localStorage: 持久化 token 和 user
    authStore-->>LoginPage: 登录成功
    LoginPage->>User: 跳转到首页
```

---

### 组合管理流程

```mermaid
sequenceDiagram
    participant User
    participant DashboardPage
    participant portfolioStore
    participant portfolioService
    participant apiClient
    participant MSW
    
    User->>DashboardPage: 点击创建组合
    DashboardPage->>DashboardPage: 显示 PortfolioForm
    User->>DashboardPage: 填写表单并提交
    DashboardPage->>portfolioStore: createPortfolio(data)
    portfolioStore->>portfolioService: create(data)
    portfolioService->>apiClient: POST /api/portfolios
    apiClient->>MSW: HTTP Request
    MSW->>MSW: 创建新组合
    MSW-->>apiClient: 返回新组合
    apiClient-->>portfolioService: 返回响应
    portfolioService-->>portfolioStore: 返回 Portfolio
    portfolioStore->>portfolioStore: 更新 portfolios 列表
    portfolioStore-->>DashboardPage: 创建成功
    DashboardPage->>User: 显示新组合
```

---

### 标的管理流程

```mermaid
sequenceDiagram
    participant User
    participant PortfolioDetailPage
    participant SymbolSearch
    participant symbolStore
    participant symbolService
    participant apiClient
    participant MSW
    
    User->>SymbolSearch: 输入搜索关键词
    SymbolSearch->>symbolService: search(query)
    symbolService->>apiClient: GET /api/symbols/search?q=query
    apiClient->>MSW: HTTP Request
    MSW->>MSW: 搜索标的
    MSW-->>apiClient: 返回搜索结果
    apiClient-->>symbolService: 返回响应
    symbolService-->>SymbolSearch: 返回 Symbol[]
    SymbolSearch->>User: 显示搜索结果
    User->>SymbolSearch: 选择标的
    SymbolSearch->>symbolStore: addSymbol(portfolioId, symbolCode)
    symbolStore->>symbolService: addToPortfolio(portfolioId, symbolCode)
    symbolService->>apiClient: POST /api/portfolios/:id/symbols
    apiClient->>MSW: HTTP Request
    MSW->>MSW: 添加标的到组合
    MSW-->>apiClient: 返回成功
    apiClient-->>symbolService: 返回响应
    symbolService-->>symbolStore: 添加成功
    symbolStore->>symbolStore: 刷新标的列表
    symbolStore-->>PortfolioDetailPage: 更新完成
    PortfolioDetailPage->>User: 显示新标的
```

---

### 价格更新流程

```mermaid
sequenceDiagram
    participant PortfolioDetailPage
    participant symbolStore
    participant SymbolTable
    participant SymbolRow
    
    PortfolioDetailPage->>symbolStore: startPriceUpdate(portfolioId)
    symbolStore->>symbolStore: 启动定时器（每 3 秒）
    
    loop 每 3 秒
        symbolStore->>symbolStore: updatePrices(portfolioId)
        symbolStore->>symbolStore: 随机更新价格
        symbolStore->>SymbolTable: 通知状态变化
        SymbolTable->>SymbolRow: 传递新价格
        SymbolRow->>SymbolRow: 触发价格动画
        SymbolRow->>PortfolioDetailPage: 重新渲染
    end
    
    PortfolioDetailPage->>symbolStore: stopPriceUpdate()
    symbolStore->>symbolStore: 清除定时器
```

---

## 通信模式

### 1. 组件与 Store 通信

**模式**: 订阅-发布模式

**实现**:
```typescript
// 组件订阅 Store 状态
const DashboardPage = () => {
  const portfolios = usePortfolioStore(state => state.portfolios)
  const loading = usePortfolioStore(state => state.loading)
  const createPortfolio = usePortfolioStore(state => state.createPortfolio)
  
  // 组件调用 Store 方法
  const handleCreate = async (data) => {
    await createPortfolio(data)
  }
  
  return // JSX
}
```

**特点**:
- 组件通过 Zustand hooks 订阅状态
- 状态变化时组件自动重新渲染
- 组件调用 Store 方法触发状态更新

---

### 2. Store 与 Service 通信

**模式**: 直接调用模式

**实现**:
```typescript
// Store 调用 Service
const usePortfolioStore = create((set) => ({
  createPortfolio: async (data) => {
    set({ loading: true })
    try {
      const portfolio = await portfolioService.create(data)
      set((state) => ({
        portfolios: [...state.portfolios, portfolio],
        loading: false
      }))
    } catch (error) {
      set({ loading: false })
      throw error
    }
  }
}))
```

**特点**:
- Store 直接调用 Service 方法
- Service 返回数据后 Store 更新状态
- 错误处理在 Store 层完成

---

### 3. Service 与 API 通信

**模式**: HTTP 请求模式

**实现**:
```typescript
// Service 调用 API
export const portfolioService = {
  create: async (data) => {
    return apiClient.post('/portfolios', data)
  }
}

// API Client 拦截请求
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

**特点**:
- Service 通过 apiClient 发送 HTTP 请求
- apiClient 自动添加认证 Token
- MSW 拦截请求并返回 Mock 数据

---

### 4. 父子组件通信

**模式**: Props 传递模式

**实现**:
```typescript
// 父组件
const DashboardPage = () => {
  const handleView = (id) => {
    navigate(`/portfolio/${id}`)
  }
  
  return (
    <PortfolioList
      portfolios={portfolios}
      onView={handleView}
    />
  )
}

// 子组件
const PortfolioList = ({ portfolios, onView }) => {
  return portfolios.map((portfolio) => (
    <PortfolioCard
      key={portfolio.id}
      portfolio={portfolio}
      onView={onView}
    />
  ))
}
```

**特点**:
- 父组件通过 props 传递数据和回调
- 子组件通过回调通知父组件
- 单向数据流，易于追踪

---

### 5. 跨组件通信

**模式**: 全局状态管理模式

**实现**:
```typescript
// 组件 A 更新状态
const LoginPage = () => {
  const login = useAuthStore(state => state.login)
  
  const handleLogin = async (credentials) => {
    await login(credentials.username, credentials.password)
  }
  
  return // JSX
}

// 组件 B 读取状态
const Header = () => {
  const user = useAuthStore(state => state.user)
  const logout = useAuthStore(state => state.logout)
  
  return // JSX
}
```

**特点**:
- 通过 Zustand Store 共享状态
- 任何组件都可以读取和更新状态
- 状态变化自动通知所有订阅者

---

## 依赖注入策略

### 1. Service 注入

**当前实现**: 直接导入

```typescript
import { authService } from '@/services/api/auth'

const useAuthStore = create((set) => ({
  login: async (username, password) => {
    const response = await authService.login({ username, password })
    // ...
  }
}))
```

**优点**:
- 简单直接
- 无需额外配置

**缺点**:
- 测试时难以 mock
- 耦合度较高

---

### 2. Context 注入（可选）

**替代方案**: 使用 React Context

```typescript
// 创建 Service Context
const ServiceContext = createContext({
  authService,
  portfolioService,
  symbolService
})

// 在 App 中提供
<ServiceContext.Provider value={{ authService, portfolioService, symbolService }}>
  <App />
</ServiceContext.Provider>

// 在组件中使用
const { authService } = useContext(ServiceContext)
```

**优点**:
- 易于测试（可以注入 mock service）
- 解耦度高

**缺点**:
- 增加复杂度
- 需要额外的 Context 配置

---

## 循环依赖处理

### 潜在循环依赖

1. **Store 之间**: 避免 Store 之间相互调用
2. **Service 之间**: 避免 Service 之间相互依赖
3. **组件之间**: 避免组件之间相互导入

### 解决方案

1. **使用事件总线**（如果需要）
2. **提取共享逻辑到工具函数**
3. **使用依赖注入**
4. **重新设计模块边界**

---

## 性能优化

### 1. 避免不必要的重新渲染

```typescript
// 使用选择器只订阅需要的状态
const portfolios = usePortfolioStore(state => state.portfolios)

// 而不是订阅整个 store
const store = usePortfolioStore()
```

### 2. 使用 React.memo

```typescript
// 对纯展示组件使用 memo
export const PortfolioCard = React.memo(({ portfolio, onView }) => {
  // ...
})
```

### 3. 使用 useCallback

```typescript
// 缓存回调函数
const handleView = useCallback((id) => {
  navigate(`/portfolio/${id}`)
}, [navigate])
```

---

## 测试策略

### 1. 组件测试

```typescript
// 测试组件与 Store 的交互
test('LoginPage calls authStore.login', async () => {
  const mockLogin = jest.fn()
  useAuthStore.setState({ login: mockLogin })
  
  render(<LoginPage />)
  // ... 触发登录
  
  expect(mockLogin).toHaveBeenCalled()
})
```

### 2. Store 测试

```typescript
// 测试 Store 与 Service 的交互
test('authStore.login calls authService', async () => {
  const mockAuthService = {
    login: jest.fn().mockResolvedValue({ user, token })
  }
  
  // ... 测试逻辑
})
```

### 3. Service 测试

```typescript
// 使用 MSW 测试 Service
test('authService.login sends correct request', async () => {
  const response = await authService.login({ username, password })
  expect(response).toEqual({ user, token })
})
```

---

## 依赖管理最佳实践

1. **单向数据流**: 数据从 Store 流向组件，组件通过 action 更新 Store
2. **最小依赖**: 组件只依赖必要的 Store 和 Service
3. **接口隔离**: Service 提供清晰的接口，隐藏实现细节
4. **依赖倒置**: 高层模块不依赖低层模块，都依赖抽象
5. **避免循环依赖**: 通过合理的模块划分避免循环依赖
