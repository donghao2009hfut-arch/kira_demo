# 股票自选组合管理系统

一个基于 React + TypeScript + Vite 的前端应用，支持用户注册、登录和自选股票组合管理。

## 功能特性

- ✅ 用户注册和登录
- ✅ 创建和管理自选组合
- ✅ 添加和删除标的
- ✅ 实时价格模拟更新
- ✅ 数据本地持久化
- ✅ 响应式设计

## 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **UI 组件库**: Ant Design
- **状态管理**: Zustand
- **路由**: React Router v6
- **HTTP 客户端**: axios
- **Mock API**: MSW (Mock Service Worker)
- **代码规范**: ESLint + Prettier

## 项目结构

```
├── src/
│   ├── pages/              # 页面组件
│   │   ├── auth/          # 认证页面
│   │   ├── dashboard/     # 仪表板
│   │   └── portfolio/     # 组合详情
│   ├── components/         # 可复用组件
│   │   ├── layout/        # 布局组件
│   │   ├── portfolio/     # 组合组件
│   │   ├── symbol/        # 标的组件
│   │   └── common/        # 通用组件
│   ├── store/             # Zustand 状态管理
│   ├── services/          # API 服务层
│   ├── mocks/             # MSW Mock API
│   ├── types/             # TypeScript 类型
│   ├── utils/             # 工具函数
│   ├── hooks/             # 自定义 Hooks
│   ├── App.tsx            # 应用入口
│   └── main.tsx           # 主入口
├── public/                # 静态资源
├── aidlc-docs/           # AI-DLC 文档
└── package.json           # 依赖配置
```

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

### 3. 构建生产版本

```bash
npm run build
```

### 4. 预览生产构建

```bash
npm run preview
```

## 开发指南

### 代码规范

项目使用 ESLint 和 Prettier 进行代码规范检查：

```bash
# 运行 ESLint
npm run lint

# 格式化代码
npm run format
```

### Mock API

项目使用 MSW 模拟后端 API，开发环境自动启动。Mock 数据位于 `src/mocks/data/` 目录。

### 状态管理

使用 Zustand 进行状态管理，Store 位于 `src/store/` 目录：
- `authStore.ts` - 用户认证状态
- `portfolioStore.ts` - 组合管理状态
- `symbolStore.ts` - 标的管理状态

### 路由配置

路由配置在 `src/App.tsx` 中：
- `/login` - 登录页
- `/register` - 注册页
- `/` - 首页（需要登录）
- `/portfolio/:id` - 组合详情（需要登录）

## 功能说明

### 用户认证

- 注册：用户名至少 3 位，密码至少 6 位
- 登录：使用用户名和密码登录
- Token 存储在 localStorage
- 未登录用户自动跳转到登录页

### 组合管理

- 创建组合：输入组合名称和描述
- 查看组合：显示所有组合列表
- 编辑组合：修改组合名称和描述
- 删除组合：删除组合及其所有标的

### 标的管理

- 搜索标的：按代码或名称搜索
- 添加标的：将标的添加到组合
- 删除标的：从组合中移除标的
- 实时更新：价格每 3 秒自动更新

## 浏览器支持

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 许可证

MIT

## 文档

完整的设计文档位于 `aidlc-docs/` 目录：
- 需求文档
- 应用设计
- NFR 需求和设计
- 代码生成计划
