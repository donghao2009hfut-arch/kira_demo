# 逻辑组件设计

本文档定义了实现 NFR 需求所需的逻辑组件和基础设施元素。

---

## 1. 前端逻辑组件概览

由于这是纯前端应用，逻辑组件主要是前端架构元素，而非传统的基础设施组件（如数据库、消息队列等）。

```
前端应用
├── 浏览器存储层
│   └── localStorage（数据持久化）
├── 网络层
│   ├── axios（HTTP 客户端）
│   └── MSW（Mock API）
├── 状态管理层
│   └── Zustand Stores（全局状态）
├── 路由层
│   └── React Router（页面路由）
└── UI 层
    └── Ant Design（组件库）
```

---

## 2. 浏览器存储层

### 2.1 localStorage

**用途**: 持久化用户数据

**存储内容**:
- 用户认证信息（user, token）
- 应用配置（可选）

**容量**: 5-10MB（足够使用）

**访问模式**:
```typescript
// 通过 Zustand persist 中间件自动管理
// 无需手动读写

// 存储结构
{
  "auth-storage": {
    "state": {
      "user": { /* 用户信息 */ },
      "token": "jwt-token",
      "isAuthenticated": true
    },
    "version": 0
  }
}
```

**生命周期**:
- 写入：用户登录时
- 读取：应用启动时
- 清除：用户登出时

**优势**:
- 浏览器原生支持
- 简单易用
- 数据持久化

**限制**:
- 仅客户端访问
- 容量有限
- 同步 API

---

## 3. 网络层

### 3.1 axios HTTP 客户端

**用途**: 发送 HTTP 请求

**配置**:
```typescript
const apiClient = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})
```

**拦截器**:
- **请求拦截器**: 自动添加 Authorization header
- **响应拦截器**: 统一错误处理

**功能**:
- 自动 JSON 转换
- 请求/响应拦截
- 超时控制
- 错误处理

---

### 3.2 MSW (Mock Service Worker)

**用途**: 模拟后端 API

**工作原理**:
1. 注册 Service Worker
2. 拦截浏览器网络请求
3. 返回模拟响应

**Handler 结构**:
```typescript
// 认证 handlers
authHandlers = [
  POST /api/auth/register
  POST /api/auth/login
]

// 组合 handlers
portfolioHandlers = [
  GET /api/portfolios
  POST /api/portfolios
  PUT /api/portfolios/:id
  DELETE /api/portfolios/:id
]

// 标的 handlers
symbolHandlers = [
  GET /api/symbols/search
  GET /api/portfolios/:id/symbols
  POST /api/portfolios/:id/symbols
  DELETE /api/portfolios/:portfolioId/symbols/:symbolId
]
```

**Mock 数据存储**:
- 内存存储（页面刷新后重置）
- 预生成的 Mock 数据
- 动态生成的响应

**优势**:
- 真实的网络请求模拟
- 无需修改业务代码
- 易于切换到真实 API

---

## 4. 状态管理层

### 4.1 Zustand Stores

**用途**: 全局状态管理

**Store 架构**:

```
Zustand Stores
├── authStore
│   ├── 状态: user, token, isAuthenticated
│   └── 方法: login, logout, register
├── portfolioStore
│   ├── 状态: portfolios, currentPortfolio, loading
│   └── 方法: fetchPortfolios, createPortfolio, updatePortfolio, deletePortfolio
└── symbolStore
    ├── 状态: portfolioSymbols, loading, priceUpdateInterval
    └── 方法: fetchSymbols, addSymbol, removeSymbol, startPriceUpdate, stopPriceUpdate
```

**特性**:
- 细粒度订阅（避免不必要的重新渲染）
- 中间件支持（persist、devtools）
- TypeScript 类型推导
- 无需 Provider

**数据流**:
```
组件 → Store Action → Service → API → Store State → 组件
```

---

## 5. 路由层

### 5.1 React Router

**用途**: 客户端路由管理

**路由结构**:
```
/
├── /login (公开)
├── /register (公开)
├── / (受保护)
│   └── DashboardPage
└── /portfolio/:id (受保护)
    └── PortfolioDetailPage
```

**路由守卫**:
- ProtectedRoute 组件
- 检查 isAuthenticated 状态
- 未认证重定向到 /login

**功能**:
- 声明式路由
- 嵌套路由
- 动态路由参数
- 编程式导航

---

## 6. UI 组件层

### 6.1 Ant Design

**用途**: UI 组件库

**核心组件**:
- **布局**: Layout, Row, Col, Grid
- **表单**: Form, Input, Button, Select
- **数据展示**: Table, Card, List, Tag
- **反馈**: Message, Notification, Modal, Spin
- **导航**: Menu, Dropdown

**主题配置**:
```typescript
<ConfigProvider
  theme={{
    token: {
      colorPrimary: '#1890ff',
      borderRadius: 4,
    }
  }}
>
  <App />
</ConfigProvider>
```

**优势**:
- 企业级设计
- 组件丰富
- TypeScript 支持
- 响应式设计

---

## 7. 定时器组件

### 7.1 价格更新定时器

**用途**: 模拟实时价格更新

**实现**:
```typescript
// 在 symbolStore 中
priceUpdateInterval: NodeJS.Timeout | null

startPriceUpdate: (portfolioId) => {
  const interval = setInterval(() => {
    updatePrices(portfolioId)
  }, 3000)
  set({ priceUpdateInterval: interval })
}

stopPriceUpdate: () => {
  clearInterval(priceUpdateInterval)
  set({ priceUpdateInterval: null })
}
```

**生命周期**:
- 启动：进入组合详情页
- 运行：每 3 秒更新一次
- 停止：离开组合详情页

**优势**:
- 自动管理
- 避免内存泄漏
- 性能影响小

---

## 8. 错误处理组件

### 8.1 ErrorBoundary

**用途**: 捕获 React 组件错误

**实现**: 类组件

**功能**:
- 捕获组件树错误
- 显示错误页面
- 记录错误日志
- 提供重置选项

**覆盖范围**: 整个应用

---

### 8.2 API 错误处理器

**用途**: 统一处理 API 错误

**实现**: axios 响应拦截器

**功能**:
- 根据状态码显示不同消息
- 401 自动登出
- 记录错误日志

---

## 9. 服务层组件

### 9.1 API 服务

**用途**: 封装 API 调用

**服务列表**:
- authService: 认证相关 API
- portfolioService: 组合管理 API
- symbolService: 标的管理 API

**职责**:
- 封装 HTTP 请求
- 提供类型安全的接口
- 隐藏实现细节

---

### 9.2 Storage 服务

**用途**: 封装 localStorage 操作

**功能**:
- 类型安全的存储接口
- 自动序列化/反序列化
- 错误处理

**实现**:
```typescript
export const storageService = {
  set: <T>(key: string, value: T): void => {
    localStorage.setItem(key, JSON.stringify(value))
  },
  get: <T>(key: string): T | null => {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : null
  },
  remove: (key: string): void => {
    localStorage.removeItem(key)
  }
}
```

---

## 10. 工具组件

### 10.1 自定义 Hooks

**useAuth**:
```typescript
const useAuth = () => {
  const { user, isAuthenticated, login, logout } = useAuthStore()
  return { user, isAuthenticated, login, logout }
}
```

**usePortfolios**:
```typescript
const usePortfolios = () => {
  const { portfolios, loading, fetchPortfolios, createPortfolio } = usePortfolioStore()
  return { portfolios, loading, fetchPortfolios, createPortfolio }
}
```

**useSymbols**:
```typescript
const useSymbols = (portfolioId: string) => {
  const { symbols, loading, fetchSymbols, addSymbol } = useSymbolStore()
  
  useEffect(() => {
    fetchSymbols(portfolioId)
    startPriceUpdate(portfolioId)
    return () => stopPriceUpdate()
  }, [portfolioId])
  
  return { symbols, loading, addSymbol }
}
```

---

## 11. 逻辑组件交互图

```
┌─────────────────────────────────────────────────────────┐
│                      浏览器                              │
│  ┌───────────────────────────────────────────────────┐  │
│  │                   React 应用                       │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │            UI 组件层                         │  │  │
│  │  │  (Ant Design + 自定义组件)                   │  │  │
│  │  └──────────────┬──────────────────────────────┘  │  │
│  │                 │                                  │  │
│  │  ┌──────────────▼──────────────────────────────┐  │  │
│  │  │         状态管理层 (Zustand)                 │  │  │
│  │  │  authStore | portfolioStore | symbolStore   │  │  │
│  │  └──────────────┬──────────────────────────────┘  │  │
│  │                 │                                  │  │
│  │  ┌──────────────▼──────────────────────────────┐  │  │
│  │  │            服务层                            │  │  │
│  │  │  authService | portfolioService | ...       │  │  │
│  │  └──────────────┬──────────────────────────────┘  │  │
│  │                 │                                  │  │
│  │  ┌──────────────▼──────────────────────────────┐  │  │
│  │  │         网络层 (axios)                       │  │  │
│  │  └──────────────┬──────────────────────────────┘  │  │
│  └─────────────────┼──────────────────────────────────┘  │
│                    │                                     │
│  ┌─────────────────▼──────────────────────────────┐     │
│  │      Service Worker (MSW)                      │     │
│  │      拦截请求 → 返回 Mock 响应                  │     │
│  └────────────────────────────────────────────────┘     │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │      localStorage                                │   │
│  │      持久化: user, token, isAuthenticated        │   │
│  └──────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────┘
```

---

## 12. 逻辑组件职责矩阵

| 组件 | 性能 | 安全 | 可用性 | 用户体验 |
|------|------|------|--------|----------|
| localStorage | - | ✓ | ✓ | - |
| axios | ✓ | ✓ | ✓ | - |
| MSW | - | - | ✓ | - |
| Zustand | ✓ | - | ✓ | - |
| React Router | ✓ | ✓ | - | ✓ |
| Ant Design | ✓ | - | - | ✓ |
| ErrorBoundary | - | - | ✓ | ✓ |
| 定时器 | ✓ | - | - | ✓ |

---

## 13. 逻辑组件配置

### 开发环境配置

```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
})

// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "strict": true,
    "jsx": "react-jsx"
  }
}

// .eslintrc.json
{
  "extends": [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:@typescript-eslint/recommended",
    "prettier"
  ]
}
```

---

## 14. 逻辑组件监控

### 开发环境监控

- **React DevTools**: 组件树和状态检查
- **Redux DevTools**: Zustand 状态监控
- **Chrome DevTools**: 网络请求、性能分析
- **Console**: 错误日志

### 生产环境监控（可选）

- **Sentry**: 错误监控
- **Google Analytics**: 用户行为分析
- **Performance API**: 性能监控

---

## 逻辑组件总结

本应用的逻辑组件主要是前端架构元素，而非传统的后端基础设施。所有组件都在浏览器中运行，通过 MSW 模拟后端 API，使用 localStorage 持久化数据。

核心逻辑组件：
1. **localStorage** - 数据持久化
2. **axios + MSW** - 网络通信
3. **Zustand** - 状态管理
4. **React Router** - 路由管理
5. **Ant Design** - UI 组件
6. **ErrorBoundary** - 错误处理
7. **定时器** - 实时更新

所有组件协同工作，实现了一个功能完整、性能优秀、用户体验良好的前端应用。
