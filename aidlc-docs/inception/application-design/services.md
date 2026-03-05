# 服务层设计

本文档定义了应用的服务层架构，包括 API 服务、状态管理和 Mock API 实现。

---

## 服务层架构

```
src/
├── services/           # 服务层
│   ├── api/           # API 调用服务
│   │   ├── auth.ts
│   │   ├── portfolio.ts
│   │   ├── symbol.ts
│   │   └── client.ts  # HTTP 客户端配置
│   ├── storage/       # 本地存储服务
│   │   └── storage.ts
│   └── error/         # 错误处理服务
│       └── errorHandler.ts
├── store/             # Zustand 状态管理
│   ├── authStore.ts
│   ├── portfolioStore.ts
│   └── symbolStore.ts
└── mocks/             # MSW Mock API
    ├── handlers/
    │   ├── auth.ts
    │   ├── portfolio.ts
    │   └── symbol.ts
    ├── data/
    │   ├── users.ts
    │   ├── portfolios.ts
    │   └── symbols.ts
    └── browser.ts     # MSW worker 配置
```

---

## API 服务层

### 1. HTTP 客户端配置

**文件**: `src/services/api/client.ts`

**职责**:
- 配置 axios 实例
- 添加请求拦截器（添加 Token）
- 添加响应拦截器（错误处理）

**接口**:
```typescript
// 创建 axios 实例
const apiClient = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
apiClient.interceptors.request.use(
  (config) => {
    // 从 localStorage 获取 token 并添加到请求头
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // 统一错误处理
    handleApiError(error)
    return Promise.reject(error)
  }
)

export default apiClient
```

---

### 2. 认证服务

**文件**: `src/services/api/auth.ts`

**职责**:
- 用户注册
- 用户登录
- 用户登出
- Token 管理

**接口**:
```typescript
export const authService = {
  // 用户注册
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    return apiClient.post('/auth/register', data)
  },
  
  // 用户登录
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    return apiClient.post('/auth/login', data)
  },
  
  // 用户登出
  logout: async (): Promise<void> => {
    return apiClient.post('/auth/logout')
  },
  
  // 获取当前用户信息
  getCurrentUser: async (): Promise<User> => {
    return apiClient.get('/auth/me')
  }
}

// 类型定义
interface RegisterRequest {
  username: string;
  password: string;
  email?: string;
}

interface LoginRequest {
  username: string;
  password: string;
}

interface AuthResponse {
  user: User;
  token: string;
}
```

---

### 3. 组合服务

**文件**: `src/services/api/portfolio.ts`

**职责**:
- 获取组合列表
- 创建组合
- 更新组合
- 删除组合

**接口**:
```typescript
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
  }
}

// 类型定义
interface CreatePortfolioRequest {
  name: string;
  description?: string;
}

interface UpdatePortfolioRequest {
  name?: string;
  description?: string;
}
```

---

### 4. 标的服务

**文件**: `src/services/api/symbol.ts`

**职责**:
- 搜索标的
- 获取组合内的标的
- 添加标的到组合
- 从组合删除标的

**接口**:
```typescript
export const symbolService = {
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
  
  // 获取所有可用标的
  getAll: async (): Promise<Symbol[]> => {
    return apiClient.get('/symbols')
  }
}
```

---

## 状态管理（Zustand Stores）

### 1. 认证 Store

**文件**: `src/store/authStore.ts`

**职责**:
- 管理用户认证状态
- 存储用户信息
- 提供登录/登出方法
- 持久化 Token

**状态和方法**:
```typescript
interface AuthState {
  // 状态
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  
  // 方法
  login: (username: string, password: string) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
  setToken: (token: string) => void;
  initAuth: () => void; // 从 localStorage 恢复认证状态
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      // 初始状态
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
      
      // 登录
      login: async (username, password) => {
        set({ loading: true })
        try {
          const response = await authService.login({ username, password })
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            loading: false
          })
          message.success('登录成功')
        } catch (error) {
          set({ loading: false })
          message.error('登录失败')
          throw error
        }
      },
      
      // 注册
      register: async (data) => {
        set({ loading: true })
        try {
          const response = await authService.register(data)
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            loading: false
          })
          message.success('注册成功')
        } catch (error) {
          set({ loading: false })
          message.error('注册失败')
          throw error
        }
      },
      
      // 登出
      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false
        })
        message.success('已登出')
      },
      
      // 设置用户
      setUser: (user) => set({ user }),
      
      // 设置 Token
      setToken: (token) => set({ token }),
      
      // 初始化认证状态
      initAuth: () => {
        const token = localStorage.getItem('token')
        const userStr = localStorage.getItem('user')
        if (token && userStr) {
          set({
            token,
            user: JSON.parse(userStr),
            isAuthenticated: true
          })
        }
      }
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
```

---

### 2. 组合 Store

**文件**: `src/store/portfolioStore.ts`

**职责**:
- 管理组合列表
- 提供 CRUD 操作
- 缓存组合数据

**状态和方法**:
```typescript
interface PortfolioState {
  // 状态
  portfolios: Portfolio[];
  currentPortfolio: Portfolio | null;
  loading: boolean;
  
  // 方法
  fetchPortfolios: () => Promise<void>;
  fetchPortfolioById: (id: string) => Promise<void>;
  createPortfolio: (data: CreatePortfolioRequest) => Promise<void>;
  updatePortfolio: (id: string, data: UpdatePortfolioRequest) => Promise<void>;
  deletePortfolio: (id: string) => Promise<void>;
  setCurrentPortfolio: (portfolio: Portfolio | null) => void;
}

export const usePortfolioStore = create<PortfolioState>((set, get) => ({
  // 初始状态
  portfolios: [],
  currentPortfolio: null,
  loading: false,
  
  // 获取所有组合
  fetchPortfolios: async () => {
    set({ loading: true })
    try {
      const portfolios = await portfolioService.getAll()
      set({ portfolios, loading: false })
    } catch (error) {
      set({ loading: false })
      message.error('获取组合列表失败')
      throw error
    }
  },
  
  // 获取单个组合
  fetchPortfolioById: async (id) => {
    set({ loading: true })
    try {
      const portfolio = await portfolioService.getById(id)
      set({ currentPortfolio: portfolio, loading: false })
    } catch (error) {
      set({ loading: false })
      message.error('获取组合详情失败')
      throw error
    }
  },
  
  // 创建组合
  createPortfolio: async (data) => {
    set({ loading: true })
    try {
      const newPortfolio = await portfolioService.create(data)
      set((state) => ({
        portfolios: [...state.portfolios, newPortfolio],
        loading: false
      }))
      message.success('创建组合成功')
    } catch (error) {
      set({ loading: false })
      message.error('创建组合失败')
      throw error
    }
  },
  
  // 更新组合
  updatePortfolio: async (id, data) => {
    set({ loading: true })
    try {
      const updatedPortfolio = await portfolioService.update(id, data)
      set((state) => ({
        portfolios: state.portfolios.map((p) =>
          p.id === id ? updatedPortfolio : p
        ),
        currentPortfolio:
          state.currentPortfolio?.id === id
            ? updatedPortfolio
            : state.currentPortfolio,
        loading: false
      }))
      message.success('更新组合成功')
    } catch (error) {
      set({ loading: false })
      message.error('更新组合失败')
      throw error
    }
  },
  
  // 删除组合
  deletePortfolio: async (id) => {
    set({ loading: true })
    try {
      await portfolioService.delete(id)
      set((state) => ({
        portfolios: state.portfolios.filter((p) => p.id !== id),
        currentPortfolio:
          state.currentPortfolio?.id === id ? null : state.currentPortfolio,
        loading: false
      }))
      message.success('删除组合成功')
    } catch (error) {
      set({ loading: false })
      message.error('删除组合失败')
      throw error
    }
  },
  
  // 设置当前组合
  setCurrentPortfolio: (portfolio) => set({ currentPortfolio: portfolio })
}))
```

---

### 3. 标的 Store

**文件**: `src/store/symbolStore.ts`

**职责**:
- 管理标的数据
- 实现价格模拟更新
- 提供搜索和过滤功能

**状态和方法**:
```typescript
interface SymbolState {
  // 状态
  symbols: Symbol[];
  portfolioSymbols: Record<string, Symbol[]>; // 按组合 ID 缓存标的
  loading: boolean;
  priceUpdateInterval: NodeJS.Timeout | null;
  
  // 方法
  fetchSymbols: (portfolioId: string) => Promise<void>;
  searchSymbols: (query: string) => Promise<Symbol[]>;
  addSymbol: (portfolioId: string, symbolCode: string) => Promise<void>;
  removeSymbol: (portfolioId: string, symbolId: string) => Promise<void>;
  startPriceUpdate: (portfolioId: string) => void;
  stopPriceUpdate: () => void;
  updatePrices: (portfolioId: string) => void;
}

export const useSymbolStore = create<SymbolState>((set, get) => ({
  // 初始状态
  symbols: [],
  portfolioSymbols: {},
  loading: false,
  priceUpdateInterval: null,
  
  // 获取组合内的标的
  fetchSymbols: async (portfolioId) => {
    set({ loading: true })
    try {
      const symbols = await symbolService.getByPortfolio(portfolioId)
      set((state) => ({
        portfolioSymbols: {
          ...state.portfolioSymbols,
          [portfolioId]: symbols
        },
        loading: false
      }))
    } catch (error) {
      set({ loading: false })
      message.error('获取标的列表失败')
      throw error
    }
  },
  
  // 搜索标的
  searchSymbols: async (query) => {
    try {
      return await symbolService.search(query)
    } catch (error) {
      message.error('搜索标的失败')
      throw error
    }
  },
  
  // 添加标的
  addSymbol: async (portfolioId, symbolCode) => {
    set({ loading: true })
    try {
      await symbolService.addToPortfolio(portfolioId, symbolCode)
      // 重新获取标的列表
      await get().fetchSymbols(portfolioId)
      message.success('添加标的成功')
    } catch (error) {
      set({ loading: false })
      message.error('添加标的失败')
      throw error
    }
  },
  
  // 删除标的
  removeSymbol: async (portfolioId, symbolId) => {
    set({ loading: true })
    try {
      await symbolService.removeFromPortfolio(portfolioId, symbolId)
      set((state) => ({
        portfolioSymbols: {
          ...state.portfolioSymbols,
          [portfolioId]: state.portfolioSymbols[portfolioId]?.filter(
            (s) => s.id !== symbolId
          )
        },
        loading: false
      }))
      message.success('删除标的成功')
    } catch (error) {
      set({ loading: false })
      message.error('删除标的失败')
      throw error
    }
  },
  
  // 开始价格更新
  startPriceUpdate: (portfolioId) => {
    const interval = setInterval(() => {
      get().updatePrices(portfolioId)
    }, 3000) // 每 3 秒更新一次
    
    set({ priceUpdateInterval: interval })
  },
  
  // 停止价格更新
  stopPriceUpdate: () => {
    const { priceUpdateInterval } = get()
    if (priceUpdateInterval) {
      clearInterval(priceUpdateInterval)
      set({ priceUpdateInterval: null })
    }
  },
  
  // 更新价格（模拟）
  updatePrices: (portfolioId) => {
    set((state) => {
      const symbols = state.portfolioSymbols[portfolioId]
      if (!symbols) return state
      
      const updatedSymbols = symbols.map((symbol) => {
        // 随机价格变动 ±0.5% ~ ±2%
        const changePercent = (Math.random() - 0.5) * 4
        const newPrice = symbol.price * (1 + changePercent / 100)
        const change = newPrice - symbol.price
        
        return {
          ...symbol,
          price: newPrice,
          change,
          changePercent
        }
      })
      
      return {
        portfolioSymbols: {
          ...state.portfolioSymbols,
          [portfolioId]: updatedSymbols
        }
      }
    })
  }
}))
```

---

## 本地存储服务

**文件**: `src/services/storage/storage.ts`

**职责**:
- 封装 localStorage 操作
- 提供类型安全的存储接口
- 处理序列化和反序列化

**接口**:
```typescript
export const storageService = {
  // 保存数据
  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Storage set error:', error)
    }
  },
  
  // 获取数据
  get: <T>(key: string): T | null => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error('Storage get error:', error)
      return null
    }
  },
  
  // 删除数据
  remove: (key: string): void => {
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error('Storage remove error:', error)
    }
  },
  
  // 清空所有数据
  clear: (): void => {
    try {
      localStorage.clear()
    } catch (error) {
      console.error('Storage clear error:', error)
    }
  }
}
```

---

## 错误处理服务

**文件**: `src/services/error/errorHandler.ts`

**职责**:
- 统一处理 API 错误
- 显示用户友好的错误消息
- 记录错误日志

**接口**:
```typescript
export const handleApiError = (error: any): void => {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status
    const message = error.response?.data?.message || '请求失败'
    
    switch (status) {
      case 400:
        notification.error({
          message: '请求错误',
          description: message
        })
        break
      case 401:
        notification.error({
          message: '未授权',
          description: '请重新登录'
        })
        // 清除认证信息并跳转到登录页
        useAuthStore.getState().logout()
        window.location.href = '/login'
        break
      case 403:
        notification.error({
          message: '禁止访问',
          description: message
        })
        break
      case 404:
        notification.error({
          message: '资源不存在',
          description: message
        })
        break
      case 500:
        notification.error({
          message: '服务器错误',
          description: '请稍后重试'
        })
        break
      default:
        notification.error({
          message: '请求失败',
          description: message
        })
    }
  } else {
    notification.error({
      message: '未知错误',
      description: '请检查网络连接'
    })
  }
  
  // 记录错误日志
  console.error('API Error:', error)
}
```

---

## Mock API 实现（MSW）

### 1. Mock 数据生成

**文件**: `src/mocks/data/symbols.ts`

**职责**: 生成模拟的标的数据

```typescript
export const mockSymbols: Symbol[] = [
  {
    id: '1',
    code: 'AAPL',
    name: 'Apple Inc.',
    price: 175.43,
    change: 2.15,
    changePercent: 1.24,
    volume: 52341000,
    marketCap: 2750000000000
  },
  {
    id: '2',
    code: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 138.21,
    change: -1.32,
    changePercent: -0.95,
    volume: 28456000,
    marketCap: 1720000000000
  },
  // ... 更多标的数据（50+ 个）
]
```

**文件**: `src/mocks/data/users.ts`

**职责**: 生成模拟的用户数据

```typescript
export const mockUsers: User[] = [
  {
    id: '1',
    username: 'demo',
    email: 'demo@example.com',
    password: 'password123', // 实际应用中应该加密
    createdAt: '2024-01-01T00:00:00Z'
  }
]
```

---

### 2. MSW Handlers

**文件**: `src/mocks/handlers/auth.ts`

**职责**: 处理认证相关的 Mock API 请求

```typescript
import { rest } from 'msw'

export const authHandlers = [
  // 注册
  rest.post('/api/auth/register', async (req, res, ctx) => {
    const { username, password, email } = await req.json()
    
    // 检查用户名是否已存在
    const existingUser = mockUsers.find((u) => u.username === username)
    if (existingUser) {
      return res(
        ctx.status(400),
        ctx.json({ message: '用户名已存在' })
      )
    }
    
    // 创建新用户
    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      password,
      createdAt: new Date().toISOString()
    }
    mockUsers.push(newUser)
    
    // 生成 Token
    const token = `mock-token-${newUser.id}`
    
    return res(
      ctx.status(200),
      ctx.json({
        user: { ...newUser, password: undefined },
        token
      })
    )
  }),
  
  // 登录
  rest.post('/api/auth/login', async (req, res, ctx) => {
    const { username, password } = await req.json()
    
    // 查找用户
    const user = mockUsers.find(
      (u) => u.username === username && u.password === password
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
```

**文件**: `src/mocks/handlers/portfolio.ts`

**职责**: 处理组合相关的 Mock API 请求

**文件**: `src/mocks/handlers/symbol.ts`

**职责**: 处理标的相关的 Mock API 请求

---

### 3. MSW Worker 配置

**文件**: `src/mocks/browser.ts`

**职责**: 配置和启动 MSW worker

```typescript
import { setupWorker } from 'msw'
import { authHandlers } from './handlers/auth'
import { portfolioHandlers } from './handlers/portfolio'
import { symbolHandlers } from './handlers/symbol'

export const worker = setupWorker(
  ...authHandlers,
  ...portfolioHandlers,
  ...symbolHandlers
)
```

---

## 服务层交互流程

### 用户登录流程
```
1. 用户在 LoginPage 输入用户名和密码
2. 调用 authStore.login(username, password)
3. authStore 调用 authService.login()
4. authService 通过 apiClient 发送 POST /api/auth/login
5. MSW 拦截请求，authHandlers 处理登录逻辑
6. 返回用户信息和 Token
7. authStore 更新状态并持久化到 localStorage
8. 页面跳转到首页
```

### 创建组合流程
```
1. 用户在 DashboardPage 点击创建组合
2. 填写组合表单并提交
3. 调用 portfolioStore.createPortfolio(data)
4. portfolioStore 调用 portfolioService.create()
5. portfolioService 通过 apiClient 发送 POST /api/portfolios
6. MSW 拦截请求，portfolioHandlers 处理创建逻辑
7. 返回新创建的组合数据
8. portfolioStore 更新状态
9. 页面显示新组合
```

### 价格更新流程
```
1. 用户进入 PortfolioDetailPage
2. 组件挂载时调用 symbolStore.startPriceUpdate(portfolioId)
3. symbolStore 启动定时器，每 3 秒调用 updatePrices()
4. updatePrices() 随机更新标的价格
5. 组件通过 useSymbolStore 订阅状态变化
6. 价格更新时组件自动重新渲染
7. 组件卸载时调用 symbolStore.stopPriceUpdate()
```

---

## 服务层最佳实践

### 1. 错误处理
- 所有 API 调用都应该有 try-catch
- 使用统一的错误处理服务
- 向用户显示友好的错误消息

### 2. 加载状态
- API 调用前设置 loading 为 true
- 调用完成后设置 loading 为 false
- 在 UI 中显示加载指示器

### 3. 数据缓存
- 在 store 中缓存常用数据
- 避免重复的 API 调用
- 实现数据失效和刷新机制

### 4. 类型安全
- 为所有 API 请求和响应定义类型
- 使用 TypeScript 严格模式
- 避免使用 any 类型

### 5. 测试
- 为服务层编写单元测试
- 使用 MSW 进行 API 测试
- 测试错误处理逻辑
