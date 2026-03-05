# 技术栈决策

本文档记录了前端应用的技术栈选择及其理由。

---

## 技术栈概览

```
前端框架: React 18 + TypeScript
构建工具: Vite
UI 组件库: Ant Design
状态管理: Zustand
路由: React Router v6
HTTP 客户端: axios
Mock API: MSW (Mock Service Worker)
代码规范: ESLint + Prettier
```

---

## 1. 前端框架

### 选择：React 18 + TypeScript

**理由**:
1. **React 18**:
   - 成熟稳定的前端框架
   - 丰富的生态系统和社区支持
   - 组件化开发，易于维护
   - Hooks API 简化状态管理
   - 并发特性提升性能

2. **TypeScript**:
   - 类型安全，减少运行时错误
   - 更好的 IDE 支持和代码提示
   - 易于重构和维护
   - 强制类型检查提高代码质量

**替代方案**:
- Vue.js: 学习曲线更平缓，但生态系统相对较小
- Angular: 功能完整但过于复杂，不适合小型项目
- Svelte: 性能优秀但生态系统不够成熟

**决策**: React + TypeScript 是最佳选择，平衡了性能、开发体验和生态系统。

---

## 2. 构建工具

### 选择：Vite

**理由**:
1. **极快的开发服务器启动**:
   - 基于 ES modules，无需打包即可启动
   - 热模块替换（HMR）速度快

2. **优化的生产构建**:
   - 使用 Rollup 打包
   - 自动代码分割
   - Tree-shaking 优化

3. **开箱即用的 TypeScript 支持**:
   - 无需额外配置
   - 类型检查和编译一体化

4. **现代化的开发体验**:
   - 支持 JSX、CSS Modules、PostCSS
   - 插件生态丰富

**替代方案**:
- Create React App (CRA): 配置简单但构建速度慢，已不再推荐
- Next.js: 功能强大但过于复杂，不需要 SSR
- Webpack: 配置复杂，构建速度慢

**决策**: Vite 是现代前端项目的最佳选择，开发体验和构建速度都优秀。

---

## 3. UI 组件库

### 选择：Ant Design (antd)

**理由**:
1. **企业级 UI 设计**:
   - 专业的设计语言
   - 适合中后台应用
   - 组件丰富且质量高

2. **完整的组件生态**:
   - 表单、表格、模态框等常用组件
   - 图标库（@ant-design/icons）
   - 响应式栅格系统

3. **TypeScript 支持**:
   - 完整的类型定义
   - 良好的 IDE 提示

4. **国际化支持**:
   - 内置中文支持
   - 可扩展多语言

5. **主题定制**:
   - 支持主题配置
   - 可自定义颜色、字体等

**替代方案**:
- Material-UI (MUI): 设计风格偏 Google，不适合中文应用
- Element Plus: Vue 生态，不适合 React
- Chakra UI: 组件较少，生态不够成熟

**决策**: Ant Design 是中文应用的最佳选择，组件丰富且设计专业。

---

## 4. 状态管理

### 选择：Zustand

**理由**:
1. **轻量级**:
   - 体积小（< 1KB gzipped）
   - API 简单易学
   - 无需 Provider 包裹

2. **TypeScript 友好**:
   - 完整的类型推导
   - 无需额外类型定义

3. **性能优秀**:
   - 基于 React hooks
   - 细粒度订阅，避免不必要的重新渲染
   - 支持选择器优化

4. **功能完整**:
   - 支持中间件（persist、devtools）
   - 支持异步操作
   - 支持派生状态

5. **开发体验好**:
   - 无样板代码
   - 易于测试
   - 支持 Redux DevTools

**替代方案**:
- Redux: 功能强大但样板代码多，过于复杂
- Context API: 简单但性能较差，不适合频繁更新
- MobX: 响应式编程，学习曲线陡峭
- Recoil: Facebook 出品但生态不够成熟

**决策**: Zustand 是小型项目的最佳选择，简单、轻量且性能优秀。

---

## 5. 路由

### 选择：React Router v6

**理由**:
1. **React 官方推荐**:
   - React 生态的标准路由库
   - 社区支持强大

2. **声明式路由**:
   - 使用 JSX 定义路由
   - 易于理解和维护

3. **功能完整**:
   - 嵌套路由
   - 动态路由
   - 路由守卫
   - 懒加载支持

4. **v6 改进**:
   - 更小的体积
   - 更好的 TypeScript 支持
   - 更简洁的 API

**替代方案**:
- TanStack Router: 新兴路由库，生态不够成熟
- Reach Router: 已合并到 React Router
- 自定义路由: 功能不完整，维护成本高

**决策**: React Router v6 是 React 应用的标准选择。

---

## 6. HTTP 客户端

### 选择：axios

**理由**:
1. **功能丰富**:
   - 请求/响应拦截器
   - 自动转换 JSON
   - 请求取消
   - 超时设置
   - 进度监控

2. **浏览器兼容性好**:
   - 支持旧版浏览器
   - 统一的 API

3. **易于配置**:
   - 创建实例
   - 全局配置
   - 拦截器链

4. **TypeScript 支持**:
   - 完整的类型定义
   - 泛型支持

**替代方案**:
- fetch: 原生 API 但功能较少，需要额外封装
- React Query + fetch: 功能强大但过于复杂，不需要缓存和重试
- ky: 轻量但功能不如 axios

**决策**: axios 是最成熟和功能完整的 HTTP 客户端。

---

## 7. Mock API

### 选择：MSW (Mock Service Worker)

**理由**:
1. **真实的网络请求模拟**:
   - 拦截浏览器网络请求
   - 无需修改应用代码
   - 与真实 API 行为一致

2. **开发体验好**:
   - 支持 REST 和 GraphQL
   - 可在浏览器和 Node.js 中使用
   - 支持请求匹配和响应定制

3. **易于测试**:
   - 可用于单元测试和集成测试
   - 与测试框架无缝集成

4. **生产就绪**:
   - 可轻松切换到真实 API
   - 无需修改业务代码

**替代方案**:
- JSON Server: 需要启动独立服务器，不够灵活
- Mirage.js: 功能类似但配置复杂
- 内置 Mock 函数: 需要修改业务代码，不够真实

**决策**: MSW 是最现代和真实的 Mock API 方案。

---

## 8. 代码规范

### 选择：ESLint + Prettier

**理由**:
1. **ESLint**:
   - 代码质量检查
   - 捕获潜在错误
   - 强制代码规范
   - 支持自定义规则

2. **Prettier**:
   - 自动格式化代码
   - 统一代码风格
   - 减少代码审查争议
   - 支持多种文件类型

3. **配合使用**:
   - ESLint 负责代码质量
   - Prettier 负责代码格式
   - 使用 eslint-config-prettier 避免冲突

**配置**:
```json
{
  "extends": [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
    "plugin:@typescript-eslint/recommended",
    "prettier"
  ],
  "plugins": ["react", "@typescript-eslint"],
  "rules": {
    "react/react-in-jsx-scope": "off",
    "@typescript-eslint/no-explicit-any": "error"
  }
}
```

**决策**: ESLint + Prettier 是前端项目的标准配置。

---

## 9. 数据持久化

### 选择：localStorage + Zustand persist

**理由**:
1. **localStorage**:
   - 浏览器原生 API
   - 简单易用
   - 数据持久化
   - 容量足够（5-10MB）

2. **Zustand persist 中间件**:
   - 自动同步 Store 和 localStorage
   - 无需手动读写
   - 支持部分状态持久化
   - 支持自定义序列化

**替代方案**:
- sessionStorage: 会话结束后清除，不适合持久化
- IndexedDB: 功能强大但过于复杂，不需要大容量存储
- Cookie: 容量小且每次请求都会发送，不适合

**决策**: localStorage + Zustand persist 是最简单和实用的方案。

---

## 10. 样式方案

### 选择：Ant Design 默认样式

**理由**:
1. **开箱即用**:
   - 无需额外配置
   - 组件样式完整
   - 设计统一

2. **主题定制**:
   - 支持 ConfigProvider 定制主题
   - 可修改颜色、字体等
   - 无需 CSS-in-JS

3. **性能优秀**:
   - CSS 文件预编译
   - 无运行时开销
   - 支持按需加载

**替代方案**:
- CSS Modules: 需要额外配置，增加复杂度
- Styled Components: 运行时开销，性能较差
- Tailwind CSS: 与 Ant Design 冲突，不推荐混用

**决策**: Ant Design 默认样式足够使用，无需额外样式方案。

---

## 11. 开发工具

### 选择的开发工具

**IDE**: VS Code
- TypeScript 支持好
- 插件丰富
- 调试方便

**浏览器**: Chrome
- DevTools 强大
- React DevTools 支持
- 性能分析工具

**版本控制**: Git
- 标准版本控制工具
- 支持分支管理
- 易于协作

---

## 12. 测试框架（预留）

### 推荐：Jest + React Testing Library

**理由**:
1. **Jest**:
   - React 官方推荐
   - 功能完整
   - 快照测试
   - 覆盖率报告

2. **React Testing Library**:
   - 关注用户行为
   - 易于编写和维护
   - 与 Jest 无缝集成

**当前状态**: 暂不需要测试，但架构支持未来添加。

---

## 技术栈依赖关系

```
React 18
├── TypeScript (类型系统)
├── Vite (构建工具)
├── React Router v6 (路由)
├── Zustand (状态管理)
│   └── persist 中间件 (持久化)
├── Ant Design (UI 组件库)
│   └── @ant-design/icons (图标)
├── axios (HTTP 客户端)
├── MSW (Mock API)
├── ESLint (代码检查)
└── Prettier (代码格式化)
```

---

## 技术栈版本

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "zustand": "^4.4.7",
    "antd": "^5.12.0",
    "@ant-design/icons": "^5.2.6",
    "axios": "^1.6.2"
  },
  "devDependencies": {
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
}
```

---

## 技术栈优势总结

### 开发效率
- Vite 快速启动和热更新
- TypeScript 类型提示和错误检查
- Ant Design 丰富的组件库
- Zustand 简单的状态管理

### 代码质量
- TypeScript 类型安全
- ESLint 代码检查
- Prettier 代码格式化
- React 组件化架构

### 性能
- React 18 并发特性
- Vite 优化的构建
- Zustand 细粒度订阅
- Ant Design 按需加载

### 可维护性
- 清晰的项目结构
- 完整的类型定义
- 统一的代码规范
- 丰富的文档

### 可扩展性
- 模块化设计
- 可插拔的 Store
- 灵活的路由配置
- 可定制的主题

---

## 技术栈风险评估

### 低风险
- React、TypeScript、Vite: 成熟稳定
- Ant Design: 企业级组件库
- axios: 广泛使用

### 中风险
- Zustand: 相对较新，但生态成熟
- MSW: 新兴技术，但功能完整

### 无风险
- React Router: 标准路由库
- ESLint、Prettier: 标准工具

---

## 技术栈学习曲线

### 容易
- React Hooks: 简单直观
- Zustand: API 简单
- Vite: 配置少

### 中等
- TypeScript: 需要学习类型系统
- Ant Design: 组件较多
- React Router: 需要理解路由概念

### 困难
- MSW: 需要理解 Service Worker
- 高级 TypeScript: 泛型、类型推导

---

## 技术栈决策总结

本技术栈选择基于以下原则：
1. **成熟稳定**: 选择经过验证的技术
2. **开发效率**: 优先考虑开发体验
3. **性能优秀**: 确保应用性能
4. **易于维护**: 代码质量和可维护性
5. **生态丰富**: 社区支持和文档完善

所有技术选择都经过充分评估，平衡了功能、性能、开发体验和维护成本。
