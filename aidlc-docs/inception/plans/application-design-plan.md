# 应用设计计划

本文档定义了前端应用的组件架构、服务层设计和依赖关系。

---

## 设计范围

基于需求文档，本应用需要设计：
- 用户认证模块
- 自选组合管理模块
- 标的管理模块
- Mock API 服务层
- 状态管理架构
- 路由和导航结构

---

## 设计问题

在开始详细设计之前，需要明确以下设计决策：

### Q1: 组件组织策略

前端组件应该如何组织？

**选项：**
- A) 按功能模块组织（auth/、portfolio/、symbol/）
- B) 按组件类型组织（pages/、components/、layouts/）
- C) 混合方式（pages/ 按功能，components/ 按可复用性）
- X) 其他（请描述）

[Answer]: C

---

### Q2: 状态管理粒度

Zustand store 应该如何划分？

**选项：**
- A) 单一全局 store（所有状态在一个 store 中）
- B) 按功能模块划分 store（authStore、portfolioStore、symbolStore）
- C) 按数据类型划分 store（userStore、dataStore、uiStore）
- X) 其他（请描述）

[Answer]: B

---

### Q3: Mock API 实现方式

MSW Mock API 应该如何组织？

**选项：**
- A) 所有 handlers 在一个文件中
- B) 按 API 模块分离 handlers（auth.handlers.ts、portfolio.handlers.ts）
- C) 按 RESTful 资源分离（users.ts、portfolios.ts、symbols.ts）
- X) 其他（请描述）

[Answer]: B

---

### Q4: 数据持久化策略

localStorage 数据应该如何管理？

**选项：**
- A) 直接在组件中读写 localStorage
- B) 在 Zustand store 中集成 localStorage 持久化
- C) 创建独立的 storage 服务层
- X) 其他（请描述）

[Answer]: B

---

### Q5: API 服务层设计

前端如何调用 Mock API？

**选项：**
- A) 直接在组件中使用 fetch/axios
- B) 创建 API 服务层（services/api/）封装所有请求
- C) 使用 React Query 或 SWR 管理数据获取
- X) 其他（请描述）

[Answer]: B

---

### Q6: 路由守卫实现

如何实现路由保护（未登录跳转）？

**选项：**
- A) 在每个页面组件中检查认证状态
- B) 创建 ProtectedRoute 高阶组件
- C) 使用 React Router loader 函数
- X) 其他（请描述）

[Answer]: B

---

### Q7: 表单处理方式

表单验证和提交应该如何处理？

**选项：**
- A) 使用 Ant Design Form 组件的内置验证
- B) 使用 React Hook Form + Ant Design
- C) 手动管理表单状态和验证
- X) 其他（请描述）

[Answer]: A

---

### Q8: 错误处理策略

API 错误和应用错误应该如何处理？

**选项：**
- A) 在每个 API 调用处单独处理
- B) 创建全局错误处理器和错误边界
- C) 使用 Ant Design message 组件统一显示错误
- D) B + C 组合
- X) 其他（请描述）

[Answer]: D

---

### Q9: 价格更新机制

标的价格模拟更新应该在哪里实现？

**选项：**
- A) 在组合详情页组件中使用 setInterval
- B) 在 symbolStore 中实现全局价格更新逻辑
- C) 创建独立的 priceSimulator 服务
- X) 其他（请描述）

[Answer]: B

---

### Q10: TypeScript 类型定义组织

类型定义应该如何组织？

**选项：**
- A) 所有类型在 types/index.ts 中
- B) 按模块分离类型文件（types/auth.ts、types/portfolio.ts）
- C) 类型定义与组件/服务放在同一文件
- X) 其他（请描述）

[Answer]: B

---

## 设计执行计划

基于上述答案，将执行以下设计任务：

### 阶段 1: 组件架构设计
- [ ] 定义页面组件（Pages）
  - [ ] 登录页（LoginPage）
  - [ ] 注册页（RegisterPage）
  - [ ] 首页/仪表板（DashboardPage）
  - [ ] 组合详情页（PortfolioDetailPage）
- [ ] 定义可复用组件（Components）
  - [ ] 布局组件（Layout、Header、Sidebar）
  - [ ] 组合卡片（PortfolioCard）
  - [ ] 标的表格（SymbolTable）
  - [ ] 标的搜索（SymbolSearch）
  - [ ] 路由守卫（ProtectedRoute）
- [ ] 定义组件职责和接口

### 阶段 2: 状态管理设计
- [ ] 设计 authStore（用户认证状态）
  - [ ] 用户信息
  - [ ] 登录/登出方法
  - [ ] Token 管理
- [ ] 设计 portfolioStore（组合管理状态）
  - [ ] 组合列表
  - [ ] CRUD 操作方法
  - [ ] 当前选中组合
- [ ] 设计 symbolStore（标的管理状态）
  - [ ] 标的数据
  - [ ] 价格更新逻辑
  - [ ] 搜索和过滤方法
- [ ] 集成 localStorage 持久化

### 阶段 3: Mock API 设计
- [ ] 设计 API 端点结构
  - [ ] 认证 API（/api/auth/*）
  - [ ] 组合 API（/api/portfolios/*）
  - [ ] 标的 API（/api/symbols/*）
- [ ] 设计 MSW handlers
  - [ ] auth.handlers.ts
  - [ ] portfolio.handlers.ts
  - [ ] symbol.handlers.ts
- [ ] 设计 Mock 数据生成器
  - [ ] 用户数据
  - [ ] 组合数据
  - [ ] 标的数据（50+ 股票）

### 阶段 4: 服务层设计
- [ ] 设计 API 服务层
  - [ ] authService（注册、登录、登出）
  - [ ] portfolioService（CRUD 操作）
  - [ ] symbolService（搜索、获取）
- [ ] 设计 storage 服务（localStorage 封装）
- [ ] 设计错误处理服务

### 阶段 5: 路由设计
- [ ] 定义路由结构
  - [ ] 公开路由（/login、/register）
  - [ ] 受保护路由（/、/portfolio/:id）
- [ ] 设计路由守卫逻辑
- [ ] 设计导航流程

### 阶段 6: 类型系统设计
- [ ] 定义核心类型
  - [ ] types/auth.ts（User、LoginRequest、RegisterRequest）
  - [ ] types/portfolio.ts（Portfolio、CreatePortfolioRequest）
  - [ ] types/symbol.ts（Symbol、SymbolSearchResult）
  - [ ] types/api.ts（ApiResponse、ApiError）
- [ ] 定义 Store 类型
- [ ] 定义组件 Props 类型

### 阶段 7: 生成设计文档
- [ ] 生成 components.md（组件清单和职责）
- [ ] 生成 component-methods.md（组件方法签名）
- [ ] 生成 services.md（服务层定义）
- [ ] 生成 component-dependency.md（依赖关系图）

---

**请填写所有 [Answer]: 标签后告知我继续执行设计。**
