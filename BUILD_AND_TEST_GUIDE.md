# 构建与测试指南

## 项目状态

✅ **已完成**：核心架构和基础代码（30+ 个文件）
📋 **待完成**：部分页面组件和业务组件

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:5173 启动

### 3. 测试登录

- 用户名：`demo`
- 密码：`password`

## 已生成的核心文件

- ✅ 项目配置（package.json、tsconfig.json、vite.config.ts等）
- ✅ 类型定义（auth、portfolio、symbol、api）
- ✅ API 服务层（client、auth、portfolio、symbol）
- ✅ 状态管理（authStore、portfolioStore、symbolStore）
- ✅ Mock API（数据、handlers）
- ✅ 通用组件（ProtectedRoute、Loading、ErrorBoundary、Layout、Header）
- ✅ 应用入口（App.tsx、main.tsx）
- ✅ 登录页面（LoginPage）

## 待完成文件

参考 `IMPLEMENTATION_GUIDE.md` 完成剩余组件：
- RegisterPage
- DashboardPage
- PortfolioDetailPage
- PortfolioCard、PortfolioList、PortfolioForm
- SymbolTable、SymbolSearch、SymbolRow

## 构建生产版本

```bash
npm run build
```

## 代码检查

```bash
npm run lint
npm run format
```

## 文档参考

- 需求文档：`aidlc-docs/inception/requirements/`
- 设计文档：`aidlc-docs/inception/application-design/`
- NFR 文档：`aidlc-docs/construction/nfr-design/`
