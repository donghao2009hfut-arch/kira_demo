# 代码生成计划

本文档定义了前端应用的详细代码生成步骤。

---

## 项目信息

- **项目类型**: 绿地项目（Greenfield）
- **代码位置**: 工作区根目录
- **技术栈**: React 18 + TypeScript + Vite + Ant Design + Zustand
- **单元数量**: 1（单一前端应用）

---

## 项目结构

```
workspace-root/
├── src/
│   ├── pages/              # 页面组件
│   ├── components/         # 可复用组件
│   ├── store/             # Zustand 状态管理
│   ├── services/          # API 服务层
│   ├── mocks/             # MSW Mock API
│   ├── types/             # TypeScript 类型定义
│   ├── utils/             # 工具函数
│   ├── hooks/             # 自定义 Hooks
│   ├── App.tsx            # 应用入口
│   ├── main.tsx           # 主入口
│   └── index.css          # 全局样式
├── public/                # 静态资源
├── index.html             # HTML 模板
├── package.json           # 依赖配置
├── tsconfig.json          # TypeScript 配置
├── vite.config.ts         # Vite 配置
├── .eslintrc.json         # ESLint 配置
├── .prettierrc            # Prettier 配置
└── README.md              # 项目文档
```

---

## 代码生成步骤

### 阶段 1: 项目初始化

#### 步骤 1: 创建项目配置文件
- [x] 创建 `package.json`（依赖和脚本）
- [x] 创建 `tsconfig.json`（TypeScript 配置）
- [x] 创建 `vite.config.ts`（Vite 配置）
- [x] 创建 `.eslintrc.json`（ESLint 配置）
- [x] 创建 `.prettierrc`（Prettier 配置）
- [x] 创建 `.gitignore`（Git 忽略文件）

#### 步骤 2: 创建 HTML 模板和入口文件
- [x] 创建 `index.html`（HTML 模板）
- [x] 创建 `src/main.tsx`（应用主入口）
- [x] 创建 `src/index.css`（全局样式）

---

### 阶段 2: 类型定义

#### 步骤 3: 创建类型定义文件
- [x] 创建 `src/types/auth.ts`（用户和认证类型）
- [x] 创建 `src/types/portfolio.ts`（组合类型）
- [x] 创建 `src/types/symbol.ts`（标的类型）
- [x] 创建 `src/types/api.ts`（API 响应类型）

---

### 阶段 3: 服务层

#### 步骤 4: 创建 API 客户端
- [x] 创建 `src/services/api/client.ts`（axios 配置和拦截器）

#### 步骤 5: 创建 API 服务
- [x] 创建 `src/services/api/auth.ts`（认证 API）
- [x] 创建 `src/services/api/portfolio.ts`（组合 API）
- [x] 创建 `src/services/api/symbol.ts`（标的 API）

#### 步骤 6: 创建工具服务
- [ ] 创建 `src/services/storage/storage.ts`（localStorage 封装）
- [ ] 创建 `src/services/error/errorHandler.ts`（错误处理）

---

### 阶段 4: 状态管理

#### 步骤 7: 创建 Zustand Stores
- [x] 创建 `src/store/authStore.ts`（认证状态管理）
- [ ] 创建 `src/store/portfolioStore.ts`（组合状态管理）
- [ ] 创建 `src/store/symbolStore.ts`（标的状态管理）

---

### 阶段 5: Mock API

#### 步骤 8: 创建 Mock 数据
- [ ] 创建 `src/mocks/data/users.ts`（用户 Mock 数据）
- [ ] 创建 `src/mocks/data/portfolios.ts`（组合 Mock 数据）
- [ ] 创建 `src/mocks/data/symbols.ts`（标的 Mock 数据）

#### 步骤 9: 创建 MSW Handlers
- [ ] 创建 `src/mocks/handlers/auth.ts`（认证 API handlers）
- [ ] 创建 `src/mocks/handlers/portfolio.ts`（组合 API handlers）
- [ ] 创建 `src/mocks/handlers/symbol.ts`（标的 API handlers）

#### 步骤 10: 配置 MSW Worker
- [ ] 创建 `src/mocks/browser.ts`（MSW worker 配置）

---

### 阶段 6: 工具函数和 Hooks

#### 步骤 11: 创建工具函数
- [ ] 创建 `src/utils/format.ts`（格式化函数）
- [ ] 创建 `src/utils/helpers.ts`（辅助函数）

#### 步骤 12: 创建自定义 Hooks
- [ ] 创建 `src/hooks/useAuth.ts`（认证 Hook）
- [ ] 创建 `src/hooks/usePortfolios.ts`（组合 Hook）
- [ ] 创建 `src/hooks/useSymbols.ts`（标的 Hook）

---

### 阶段 7: 通用组件

#### 步骤 13: 创建布局组件
- [ ] 创建 `src/components/layout/Layout.tsx`（主布局）
- [ ] 创建 `src/components/layout/Header.tsx`（头部）

#### 步骤 14: 创建通用组件
- [ ] 创建 `src/components/common/ProtectedRoute.tsx`（路由守卫）
- [ ] 创建 `src/components/common/Loading.tsx`（加载组件）
- [ ] 创建 `src/components/common/ErrorBoundary.tsx`（错误边界）

---

### 阶段 8: 组合相关组件

#### 步骤 15: 创建组合组件
- [ ] 创建 `src/components/portfolio/PortfolioCard.tsx`（组合卡片）
- [ ] 创建 `src/components/portfolio/PortfolioForm.tsx`（组合表单）
- [ ] 创建 `src/components/portfolio/PortfolioList.tsx`（组合列表）

---

### 阶段 9: 标的相关组件

#### 步骤 16: 创建标的组件
- [ ] 创建 `src/components/symbol/SymbolTable.tsx`（标的表格）
- [ ] 创建 `src/components/symbol/SymbolSearch.tsx`（标的搜索）
- [ ] 创建 `src/components/symbol/SymbolRow.tsx`（标的行）

---

### 阶段 10: 页面组件

#### 步骤 17: 创建认证页面
- [ ] 创建 `src/pages/auth/LoginPage.tsx`（登录页）
- [ ] 创建 `src/pages/auth/RegisterPage.tsx`（注册页）

#### 步骤 18: 创建主要页面
- [ ] 创建 `src/pages/dashboard/DashboardPage.tsx`（仪表板）
- [ ] 创建 `src/pages/portfolio/PortfolioDetailPage.tsx`（组合详情）

---

### 阶段 11: 应用入口

#### 步骤 19: 创建 App 组件
- [ ] 创建 `src/App.tsx`（应用根组件，包含路由配置）

---

### 阶段 12: 文档

#### 步骤 20: 创建项目文档
- [x] 创建 `README.md`（项目说明、安装和运行指南）
- [x] 创建代码摘要文档 `aidlc-docs/construction/code/code-summary.md`

---

## 代码生成原则

### 1. 代码质量
- 使用 TypeScript 严格模式
- 遵循 ESLint 规则
- 添加中文注释
- 保持代码简洁

### 2. 组件设计
- 单一职责原则
- Props 类型定义
- 使用函数组件和 Hooks
- 适当使用 React.memo

### 3. 状态管理
- 按功能划分 Store
- 使用 Zustand persist 持久化
- 异步操作统一处理
- 细粒度订阅

### 4. 错误处理
- 全局错误边界
- API 错误统一处理
- 用户友好的错误提示
- 错误日志记录

### 5. 性能优化
- 代码分割（React.lazy）
- 组件优化（memo、useMemo、useCallback）
- 列表优化（稳定 key）
- 避免不必要的渲染

---

## 依赖关系

### 生产依赖
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "zustand": "^4.4.7",
  "antd": "^5.12.0",
  "@ant-design/icons": "^5.2.6",
  "axios": "^1.6.2"
}
```

### 开发依赖
```json
{
  "@types/react": "^18.2.43",
  "@types/react-dom": "^18.2.17",
  "@vitejs/plugin-react": "^4.2.1",
  "typescript": "^5.3.3",
  "vite": "^5.0.8",
  "msw": "^2.0.11",
  "eslint": "^8.55.0",
  "eslint-config-prettier": "^9.1.0",
  "eslint-plugin-react": "^7.33.2",
  "eslint-plugin-react-hooks": "^4.6.0",
  "@typescript-eslint/eslint-plugin": "^6.14.0",
  "@typescript-eslint/parser": "^6.14.0",
  "prettier": "^3.1.1"
}
```

---

## 验收标准

### 代码质量
- [ ] TypeScript 编译无错误
- [ ] ESLint 检查通过
- [ ] Prettier 格式化一致
- [ ] 无 `any` 类型使用

### 功能完整性
- [ ] 用户注册和登录功能
- [ ] 组合 CRUD 操作
- [ ] 标的添加和删除
- [ ] 价格实时更新
- [ ] 数据持久化

### 用户体验
- [ ] 加载状态显示
- [ ] 错误提示友好
- [ ] 操作有确认
- [ ] 响应式布局

### 性能
- [ ] 首屏加载 < 2 秒
- [ ] 页面切换流畅
- [ ] 列表渲染无卡顿

---

**此计划是代码生成的唯一依据，所有代码生成必须严格按照此计划执行。**
