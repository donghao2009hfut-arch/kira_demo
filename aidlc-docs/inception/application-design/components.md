# 组件架构设计

本文档定义了应用的所有组件、它们的职责和接口。

---

## 组件组织结构

```
src/
├── pages/              # 页面组件（按功能组织）
│   ├── auth/
│   │   ├── LoginPage.tsx
│   │   └── RegisterPage.tsx
│   ├── dashboard/
│   │   └── DashboardPage.tsx
│   └── portfolio/
│       └── PortfolioDetailPage.tsx
├── components/         # 可复用组件
│   ├── layout/
│   │   ├── Layout.tsx
│   │   ├── Header.tsx
│   │   └── Sidebar.tsx
│   ├── portfolio/
│   │   ├── PortfolioCard.tsx
│   │   ├── PortfolioForm.tsx
│   │   └── PortfolioList.tsx
│   ├── symbol/
│   │   ├── SymbolTable.tsx
│   │   ├── SymbolSearch.tsx
│   │   └── SymbolRow.tsx
│   └── common/
│       ├── ProtectedRoute.tsx
│       ├── Loading.tsx
│       └── ErrorBoundary.tsx
└── App.tsx             # 应用根组件
```

---

## 页面组件（Pages）

### 1. LoginPage
**路径**: `src/pages/auth/LoginPage.tsx`

**职责**:
- 渲染登录表单
- 处理用户登录提交
- 显示登录错误信息
- 提供跳转到注册页的链接

**主要功能**:
- 用户名和密码输入
- 表单验证
- 调用 authService.login()
- 登录成功后跳转到首页

**依赖**:
- authStore（登录方法）
- authService（API 调用）
- Ant Design Form 组件

---

### 2. RegisterPage
**路径**: `src/pages/auth/RegisterPage.tsx`

**职责**:
- 渲染注册表单
- 处理用户注册提交
- 显示注册错误信息
- 提供跳转到登录页的链接

**主要功能**:
- 用户名、密码、邮箱输入
- 表单验证（密码强度、用户名唯一性）
- 调用 authService.register()
- 注册成功后自动登录并跳转

**依赖**:
- authStore（注册方法）
- authService（API 调用）
- Ant Design Form 组件

---

### 3. DashboardPage
**路径**: `src/pages/dashboard/DashboardPage.tsx`

**职责**:
- 显示用户的所有自选组合
- 提供创建新组合的入口
- 显示组合统计信息
- 处理组合的删除和重命名

**主要功能**:
- 加载并显示组合列表
- 创建新组合对话框
- 组合卡片展示
- 跳转到组合详情页

**依赖**:
- portfolioStore（组合数据和操作）
- portfolioService（API 调用）
- PortfolioList 组件
- PortfolioForm 组件

---

### 4. PortfolioDetailPage
**路径**: `src/pages/portfolio/PortfolioDetailPage.tsx`

**职责**:
- 显示指定组合的详细信息
- 显示组合内的标的列表
- 提供添加和删除标的功能
- 实时更新标的价格

**主要功能**:
- 根据路由参数加载组合数据
- 显示标的表格
- 标的搜索和添加
- 标的删除
- 价格实时更新

**依赖**:
- portfolioStore（组合数据）
- symbolStore（标的数据和价格更新）
- SymbolTable 组件
- SymbolSearch 组件

---

## 可复用组件（Components）

### 布局组件

#### 1. Layout
**路径**: `src/components/layout/Layout.tsx`

**职责**:
- 提供应用的整体布局结构
- 包含 Header 和主内容区域
- 响应式布局适配

**Props**:
```typescript
interface LayoutProps {
  children: React.ReactNode;
}
```

**依赖**:
- Ant Design Layout 组件
- Header 组件

---

#### 2. Header
**路径**: `src/components/layout/Header.tsx`

**职责**:
- 显示应用标题和 Logo
- 显示当前登录用户信息
- 提供登出按钮
- 导航菜单（可选）

**Props**:
```typescript
interface HeaderProps {
  // 无额外 props，从 authStore 获取用户信息
}
```

**依赖**:
- authStore（用户信息、登出方法）
- Ant Design Menu、Dropdown 组件

---

### 组合相关组件

#### 3. PortfolioCard
**路径**: `src/components/portfolio/PortfolioCard.tsx`

**职责**:
- 显示单个组合的卡片视图
- 显示组合名称、标的数量、创建时间
- 提供操作按钮（查看、重命名、删除）

**Props**:
```typescript
interface PortfolioCardProps {
  portfolio: Portfolio;
  onView: (id: string) => void;
  onRename: (id: string) => void;
  onDelete: (id: string) => void;
}
```

**依赖**:
- Ant Design Card、Button、Dropdown 组件

---

#### 4. PortfolioForm
**路径**: `src/components/portfolio/PortfolioForm.tsx`

**职责**:
- 渲染创建/编辑组合的表单
- 表单验证
- 提交表单数据

**Props**:
```typescript
interface PortfolioFormProps {
  initialValues?: Partial<Portfolio>;
  onSubmit: (values: CreatePortfolioRequest) => void;
  onCancel: () => void;
}
```

**依赖**:
- Ant Design Form、Input、Modal 组件

---

#### 5. PortfolioList
**路径**: `src/components/portfolio/PortfolioList.tsx`

**职责**:
- 显示组合列表（网格或列表视图）
- 处理空状态显示
- 加载状态显示

**Props**:
```typescript
interface PortfolioListProps {
  portfolios: Portfolio[];
  loading: boolean;
  onView: (id: string) => void;
  onRename: (id: string) => void;
  onDelete: (id: string) => void;
}
```

**依赖**:
- PortfolioCard 组件
- Ant Design Row、Col、Empty、Spin 组件

---

### 标的相关组件

#### 6. SymbolTable
**路径**: `src/components/symbol/SymbolTable.tsx`

**职责**:
- 以表格形式显示标的列表
- 支持排序（按价格、涨跌幅等）
- 显示价格变动动画
- 提供删除标的操作

**Props**:
```typescript
interface SymbolTableProps {
  symbols: Symbol[];
  loading: boolean;
  onDelete: (symbolId: string) => void;
  onSort: (field: string, order: 'asc' | 'desc') => void;
}
```

**依赖**:
- SymbolRow 组件
- Ant Design Table 组件

---

#### 7. SymbolSearch
**路径**: `src/components/symbol/SymbolSearch.tsx`

**职责**:
- 提供标的搜索输入框
- 显示搜索结果列表
- 处理标的添加操作

**Props**:
```typescript
interface SymbolSearchProps {
  portfolioId: string;
  onAdd: (symbolCode: string) => void;
}
```

**依赖**:
- symbolService（搜索 API）
- Ant Design AutoComplete、Input 组件

---

#### 8. SymbolRow
**路径**: `src/components/symbol/SymbolRow.tsx`

**职责**:
- 显示单个标的的行数据
- 根据涨跌显示颜色
- 显示价格变动动画

**Props**:
```typescript
interface SymbolRowProps {
  symbol: Symbol;
  onDelete: (symbolId: string) => void;
}
```

**依赖**:
- Ant Design Tag、Button 组件

---

### 通用组件

#### 9. ProtectedRoute
**路径**: `src/components/common/ProtectedRoute.tsx`

**职责**:
- 检查用户认证状态
- 未登录用户重定向到登录页
- 已登录用户渲染子组件

**Props**:
```typescript
interface ProtectedRouteProps {
  children: React.ReactNode;
}
```

**依赖**:
- authStore（认证状态）
- React Router Navigate 组件

---

#### 10. Loading
**路径**: `src/components/common/Loading.tsx`

**职责**:
- 显示全局加载指示器
- 可配置加载文本

**Props**:
```typescript
interface LoadingProps {
  tip?: string;
}
```

**依赖**:
- Ant Design Spin 组件

---

#### 11. ErrorBoundary
**路径**: `src/components/common/ErrorBoundary.tsx`

**职责**:
- 捕获组件树中的 JavaScript 错误
- 显示友好的错误页面
- 记录错误信息

**Props**:
```typescript
interface ErrorBoundaryProps {
  children: React.ReactNode;
}
```

**State**:
```typescript
interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}
```

**依赖**:
- React.Component（类组件）
- Ant Design Result 组件

---

## 根组件

### App
**路径**: `src/App.tsx`

**职责**:
- 应用入口组件
- 配置路由
- 初始化 MSW Mock API
- 包裹 ErrorBoundary

**主要功能**:
- 定义路由结构
- 配置 React Router
- 启动 MSW worker
- 应用全局样式

**依赖**:
- React Router BrowserRouter、Routes、Route
- 所有页面组件
- ErrorBoundary 组件
- MSW worker

---

## 组件层次结构

```
App
├── ErrorBoundary
│   └── BrowserRouter
│       └── Routes
│           ├── Route (/) - ProtectedRoute
│           │   └── Layout
│           │       └── DashboardPage
│           │           └── PortfolioList
│           │               └── PortfolioCard (多个)
│           ├── Route (/portfolio/:id) - ProtectedRoute
│           │   └── Layout
│           │       └── PortfolioDetailPage
│           │           ├── SymbolSearch
│           │           └── SymbolTable
│           │               └── SymbolRow (多个)
│           ├── Route (/login)
│           │   └── LoginPage
│           └── Route (/register)
│               └── RegisterPage
```

---

## 组件通信模式

### 1. 父子组件通信
- **Props 传递**: 父组件通过 props 向子组件传递数据和回调函数
- **事件回调**: 子组件通过回调函数通知父组件

### 2. 跨组件通信
- **Zustand Store**: 使用全局状态管理跨组件共享数据
- **Context API**: 用于主题、语言等全局配置（可选）

### 3. 组件与服务通信
- **Service Layer**: 组件通过服务层调用 API
- **Store Actions**: 组件调用 store 的 action 方法，store 内部调用服务

---

## 响应式设计策略

### 断点定义
- **移动端**: < 768px
- **平板**: 768px - 1024px
- **桌面端**: > 1024px

### 组件适配
- **Layout**: 移动端隐藏 Sidebar，使用 Drawer
- **PortfolioList**: 移动端单列，桌面端多列网格
- **SymbolTable**: 移动端简化列显示，桌面端显示完整列
- **Header**: 移动端折叠菜单，桌面端展开菜单

---

## 性能优化策略

### 1. 组件优化
- 使用 `React.memo` 包裹纯展示组件
- 使用 `useMemo` 缓存计算结果
- 使用 `useCallback` 缓存回调函数

### 2. 列表渲染优化
- 为列表项提供稳定的 `key`
- 考虑虚拟滚动（如果列表很长）

### 3. 代码分割
- 使用 `React.lazy` 和 `Suspense` 懒加载页面组件
- 按路由分割代码

---

## 可访问性（Accessibility）

### 1. 语义化 HTML
- 使用正确的 HTML 标签（button、nav、main 等）
- 提供有意义的 alt 文本

### 2. 键盘导航
- 确保所有交互元素可通过键盘访问
- 提供合理的 tab 顺序

### 3. ARIA 属性
- 使用 Ant Design 组件的内置 ARIA 支持
- 为自定义组件添加必要的 ARIA 属性

---

## 组件测试策略

### 1. 单元测试
- 测试组件渲染
- 测试用户交互
- 测试边界情况

### 2. 集成测试
- 测试组件间交互
- 测试路由导航
- 测试 API 调用

### 3. 端到端测试
- 测试完整用户流程
- 测试跨页面交互
