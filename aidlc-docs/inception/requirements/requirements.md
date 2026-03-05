# 需求文档

## 意图分析摘要

### 用户请求
开发一个前端系统，支持用户注册、登录，以及创建和管理自选股票组合，为各个组合添加自选标的 Symbol。

### 请求类型
新项目开发（绿地项目）

### 范围估计
单应用前端项目，包含 Mock API 和模拟数据

### 复杂度估计
中等 - 涉及用户认证、数据管理、状态管理和多页面路由

---

## 功能需求

### FR-1: 用户认证模块

#### FR-1.1: 用户注册
- 用户可以通过用户名和密码注册新账户
- 注册字段：
  - 用户名（必填，唯一）
  - 密码（必填，最小 6 位）
  - 邮箱（必填）
- 注册成功后自动登录并跳转到首页
- 表单验证：用户名不能重复、密码强度检查

#### FR-1.2: 用户登录
- 用户可以使用用户名和密码登录
- 登录成功后：
  - 生成 JWT Token 并存储在 localStorage
  - 跳转到首页/仪表板
- 登录失败显示错误提示
- 支持"记住我"功能（可选）

#### FR-1.3: 用户登出
- 用户可以退出登录
- 清除本地存储的认证信息
- 跳转回登录页

#### FR-1.4: 路由守卫
- 未登录用户访问受保护页面时自动跳转到登录页
- 已登录用户访问登录/注册页时跳转到首页

---

### FR-2: 自选组合管理

#### FR-2.1: 创建组合
- 用户可以创建新的自选组合
- 组合信息包括：
  - 组合名称（必填，最多 50 字符）
  - 组合描述（可选，最多 200 字符）
  - 创建时间（自动生成）
  - 标的数量（自动统计）

#### FR-2.2: 查看组合列表
- 显示当前用户的所有自选组合
- 每个组合卡片显示：
  - 组合名称
  - 标的数量
  - 创建时间
  - 操作按钮（查看详情、重命名、删除）

#### FR-2.3: 重命名组合
- 用户可以修改组合名称和描述
- 实时保存更改

#### FR-2.4: 删除组合
- 用户可以删除组合
- 删除前显示确认对话框
- 删除组合时同时删除组合内的所有标的

#### FR-2.5: 查看组合详情
- 点击组合进入详情页
- 显示组合内所有标的列表
- 支持在详情页添加/删除标的

---

### FR-3: 自选标的管理

#### FR-3.1: 添加标的
- 用户可以向组合中添加标的
- 支持通过标的代码搜索
- 标的信息包括：
  - 标的代码（Symbol，如 AAPL、GOOGL）
  - 标的名称（如 Apple Inc.、Google）
  - 当前价格
  - 涨跌幅（百分比）
  - 涨跌额
  - 成交量
  - 市值

#### FR-3.2: 删除标的
- 用户可以从组合中移除标的
- 删除前显示确认提示

#### FR-3.3: 标的列表展示
- 以表格形式展示标的列表
- 显示字段：代码、名称、价格、涨跌幅、涨跌额、成交量
- 涨跌幅用颜色区分（红色上涨、绿色下跌）

#### FR-3.4: 标的搜索
- 提供搜索框，支持按代码或名称搜索标的
- 实时过滤搜索结果
- 显示可添加的标的列表

#### FR-3.5: 标的排序
- 支持按以下字段排序：
  - 标的代码
  - 价格
  - 涨跌幅
  - 成交量
- 支持升序/降序切换

#### FR-3.6: 价格模拟更新
- 使用定时器模拟标的价格实时变动
- 每 3-5 秒随机更新价格（±0.5% ~ ±2%）
- 价格变动时显示动画效果

#### FR-3.7: 添加交互
- 标的有2个状态：已添加/未添加
- 默认状态为未添加，此时点击右侧按钮'+'可以完成添加，toast提醒'添加成功'
- 已添加的标的，此时点击右侧按钮'-'可以移除，toast提醒'移除成功'

---

### FR-4: 页面路由

#### FR-4.1: 登录页 (`/login`)
- 用户登录表单
- 跳转到注册页链接

#### FR-4.2: 注册页 (`/register`)
- 用户注册表单
- 跳转到登录页链接

#### FR-4.3: 首页/仪表板 (`/`)
- 显示用户的所有自选组合
- 提供创建新组合按钮
- 需要登录才能访问

#### FR-4.4: 组合详情页 (`/portfolio/:id`)
- 显示指定组合的详细信息
- 显示组合内的标的列表
- 提供添加标的功能
- 需要登录才能访问

---

## 非功能需求

### NFR-1: 技术栈

#### NFR-1.1: 前端框架
- **框架**: React 18+
- **语言**: TypeScript
- **构建工具**: Vite

#### NFR-1.2: UI 组件库
- **组件库**: Ant Design (antd)
- **图标**: @ant-design/icons

#### NFR-1.3: 状态管理
- **方案**: Zustand（轻量级状态管理）
- 管理全局状态：用户信息、认证状态

#### NFR-1.4: 路由
- **库**: React Router v6
- 支持路由守卫和动态路由

#### NFR-1.5: Mock API
- **方案**: MSW (Mock Service Worker)
- 拦截网络请求，模拟真实 API 响应
- 支持 RESTful API 风格

---

### NFR-2: 数据模型

#### NFR-2.1: 用户模型
```typescript
interface User {
  id: string;
  username: string;
  email?: string;
  createdAt: string;
}
```

#### NFR-2.2: 组合模型
```typescript
interface Portfolio {
  id: string;
  userId: string;
  name: string;
  description?: string;
  createdAt: string;
  symbolCount: number;
}
```

#### NFR-2.3: 标的模型
```typescript
interface Symbol {
  id: string;
  code: string;          // 如 AAPL
  name: string;          // 如 Apple Inc.
  price: number;         // 当前价格
  change: number;        // 涨跌额
  changePercent: number; // 涨跌幅
  volume: number;        // 成交量
  marketCap: number;     // 市值
}
```

#### NFR-2.4: 组合-标的关联模型
```typescript
interface PortfolioSymbol {
  id: string;
  portfolioId: string;
  symbolId: string;
  addedAt: string;
}
```

---

### NFR-3: 数据持久化
- 使用 **localStorage** 存储：
  - 用户认证 Token
  - 用户信息
  - 组合数据
  - 标的数据
- 页面刷新后数据保持不变

---

### NFR-4: 响应式设计
- 支持桌面端和移动端
- 断点设置：
  - 移动端：< 768px
  - 平板：768px - 1024px
  - 桌面端：> 1024px
- 使用 Ant Design 的响应式栅格系统

---

### NFR-5: 用户体验

#### NFR-5.1: 加载状态
- 所有异步操作显示加载指示器
- 使用 Ant Design 的 Spin 组件

#### NFR-5.2: 错误处理
- 表单验证错误实时显示
- API 错误显示友好提示信息
- 使用 Ant Design 的 message 组件

#### NFR-5.3: 交互反馈
- 按钮点击有视觉反馈
- 操作成功显示成功提示
- 删除操作需要二次确认

---

### NFR-6: 代码质量

#### NFR-6.1: 代码规范
- 配置 ESLint + Prettier
- 使用 TypeScript 严格模式
- 遵循 React 最佳实践

#### NFR-6.2: 项目结构
```
src/
├── components/      # 可复用组件
├── pages/          # 页面组件
├── store/          # Zustand 状态管理
├── services/       # API 服务层
├── mocks/          # MSW Mock 配置
├── types/          # TypeScript 类型定义
├── utils/          # 工具函数
├── hooks/          # 自定义 Hooks
└── App.tsx         # 应用入口
```

---

### NFR-7: Mock 数据

#### NFR-7.1: 数据量
- 预置 3-5 个测试用户
- 每个用户 5-10 个组合
- 每个组合 5-15 个标的
- 标的池包含 50+ 个常见股票（美股为主）

#### NFR-7.2: 数据真实性
- 使用真实的股票代码和名称
- 价格范围合理（$10 - $500）
- 涨跌幅范围：-10% ~ +10%
- 成交量和市值符合实际规模

---

### NFR-8: 性能要求
- 首屏加载时间 < 2 秒
- 页面切换流畅，无明显卡顿
- 列表渲染优化（虚拟滚动，如果数据量大）

---

### NFR-9: 浏览器兼容性
- 支持现代浏览器：
  - Chrome 90+
  - Firefox 88+
  - Safari 14+
  - Edge 90+

---

## Mock API 端点设计

### 用户认证 API

#### POST `/api/auth/register`
注册新用户

**请求体：**
```json
{
  "username": "string",
  "password": "string",
  "email": "string (optional)"
}
```

**响应：**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "string",
      "username": "string",
      "email": "string"
    },
    "token": "string"
  }
}
```

#### POST `/api/auth/login`
用户登录

**请求体：**
```json
{
  "username": "string",
  "password": "string"
}
```

**响应：**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "string",
      "username": "string",
      "email": "string"
    },
    "token": "string"
  }
}
```

---

### 组合管理 API

#### GET `/api/portfolios`
获取当前用户的所有组合

**响应：**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "name": "string",
      "description": "string",
      "createdAt": "string",
      "symbolCount": number
    }
  ]
}
```

#### POST `/api/portfolios`
创建新组合

**请求体：**
```json
{
  "name": "string",
  "description": "string (optional)"
}
```

#### PUT `/api/portfolios/:id`
更新组合信息

**请求体：**
```json
{
  "name": "string",
  "description": "string"
}
```

#### DELETE `/api/portfolios/:id`
删除组合

---

### 标的管理 API

#### GET `/api/portfolios/:id/symbols`
获取组合内的标的列表

**响应：**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "code": "string",
      "name": "string",
      "price": number,
      "change": number,
      "changePercent": number,
      "volume": number,
      "marketCap": number
    }
  ]
}
```

#### POST `/api/portfolios/:id/symbols`
向组合添加标的

**请求体：**
```json
{
  "symbolCode": "string"
}
```

#### DELETE `/api/portfolios/:portfolioId/symbols/:symbolId`
从组合中删除标的

#### GET `/api/symbols/search`
搜索标的

**查询参数：**
- `q`: 搜索关键词（代码或名称）

**响应：**
```json
{
  "success": true,
  "data": [
    {
      "id": "string",
      "code": "string",
      "name": "string",
      "price": number,
      "changePercent": number
    }
  ]
}
```

---

## 验收标准

### AC-1: 用户认证
- [ ] 用户可以成功注册新账户
- [ ] 用户可以使用正确的用户名和密码登录
- [ ] 登录失败时显示错误提示
- [ ] 未登录用户无法访问受保护页面
- [ ] 用户可以成功登出

### AC-2: 组合管理
- [ ] 用户可以创建新的自选组合
- [ ] 用户可以查看所有组合列表
- [ ] 用户可以重命名组合
- [ ] 用户可以删除组合
- [ ] 删除组合时显示确认对话框

### AC-3: 标的管理
- [ ] 用户可以搜索并添加标的到组合
- [ ] 用户可以从组合中删除标的
- [ ] 标的列表正确显示价格、涨跌幅等信息
- [ ] 涨跌幅用颜色区分（红涨绿跌）
- [ ] 价格每 3-5 秒自动更新

### AC-4: 用户体验
- [ ] 所有表单都有验证
- [ ] 操作成功显示提示信息
- [ ] 页面在移动端和桌面端都能正常显示
- [ ] 页面刷新后数据不丢失

---

## 项目交付物

1. **源代码**
   - 完整的 React + TypeScript 项目
   - 配置好的 Vite 构建环境
   - ESLint + Prettier 配置

2. **Mock API**
   - MSW 配置和 handlers
   - Mock 数据生成脚本

3. **文档**
   - README.md（项目说明、安装和运行指南）
   - API 文档（Mock API 端点说明）

4. **运行环境**
   - 开发服务器配置
   - 本地运行命令

---

## 技术约束

1. 不依赖真实后端服务
2. 所有数据存储在浏览器本地
3. 使用 Mock API 模拟网络请求
4. 支持现代浏览器（不考虑 IE）

---

## 假设和依赖

1. 用户使用现代浏览器访问应用
2. 用户浏览器启用 JavaScript 和 localStorage
3. 开发环境已安装 Node.js 18+ 和 npm/yarn
