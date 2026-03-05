# NFR 设计计划

本文档将 NFR 需求转化为具体的设计模式和逻辑组件。

---

## 设计范围

基于 NFR 需求，需要设计以下方面：
- 性能优化模式
- 错误处理和恢复模式
- 安全性实现模式
- 状态管理模式
- 数据持久化模式
- 用户体验优化模式

---

## NFR 设计执行计划

### 阶段 1: 性能优化设计
- [ ] 设计代码分割策略（按路由分割）
- [ ] 设计组件懒加载方案
- [ ] 设计列表渲染优化（React.memo、useMemo、useCallback）
- [ ] 设计价格更新机制（定时器 + 状态更新）
- [ ] 设计资源加载优化（图片、字体）

### 阶段 2: 错误处理设计
- [ ] 设计全局错误边界（ErrorBoundary）
- [ ] 设计 API 错误处理流程（拦截器 + 统一处理）
- [ ] 设计用户友好的错误提示（message + notification）
- [ ] 设计错误日志记录机制

### 阶段 3: 安全性设计
- [ ] 设计认证流程（JWT Token + localStorage）
- [ ] 设计路由守卫机制（ProtectedRoute）
- [ ] 设计 XSS 防护策略（React 默认转义）
- [ ] 设计表单验证模式（Ant Design Form）

### 阶段 4: 状态管理设计
- [ ] 设计 Store 架构（authStore、portfolioStore、symbolStore）
- [ ] 设计状态持久化方案（Zustand persist）
- [ ] 设计状态订阅优化（选择器）
- [ ] 设计异步操作处理（async/await + loading 状态）

### 阶段 5: 数据持久化设计
- [ ] 设计 localStorage 封装（storageService）
- [ ] 设计数据序列化和反序列化
- [ ] 设计数据恢复机制（页面刷新后）
- [ ] 设计数据清理策略（登出时）

### 阶段 6: 用户体验设计
- [ ] 设计加载状态显示（全局 + 局部 + 按钮）
- [ ] 设计动画效果（价格变动、按钮反馈）
- [ ] 设计响应式布局（Ant Design Grid）
- [ ] 设计操作反馈（message、notification、Modal.confirm）

### 阶段 7: Mock API 设计
- [ ] 设计 MSW handlers 结构
- [ ] 设计 Mock 数据生成器
- [ ] 设计请求拦截和响应模拟
- [ ] 设计数据持久化（内存存储）

### 阶段 8: 生成设计文档
- [ ] 生成 nfr-design-patterns.md（设计模式详解）
- [ ] 生成 logical-components.md（逻辑组件设计）

---

**所有设计决策基于 NFR 需求，无需额外问题。**
