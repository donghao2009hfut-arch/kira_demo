# 变更请求 CR-002: 我的自选 Tab 页

## 变更信息
- **CR ID**: CR-002
- **提交日期**: 2026-03-05
- **优先级**: 高
- **类型**: 功能重构 + 新增
- **状态**: 实施中

---

## 变更描述

### 用户需求
1. 隐藏「我的组合」页面（/dashboard），该功能不再需要
2. 用户登录后直接进入「标的市场」页面（/symbols）
3. 在标的市场页面添加 Tab 切换：「全部标的」和「我的自选」

### 详细说明

#### 1. 移除组合功能
- 注释掉 /dashboard 路由
- 移除 Header 中的「我的组合」导航项
- 保留代码以便将来可能恢复

#### 2. 修改默认首页
- 登录成功后跳转到 /symbols
- 根路径 / 重定向到 /symbols

#### 3. 新增「我的自选」Tab
- 在标的市场页面添加 Ant Design Tabs 组件
- Tab 1: 「全部标的」- 显示所有 52 个标的
- Tab 2: 「我的自选」- 只显示已收藏的标的
- 两个 Tab 共享搜索框和表格组件
- 收藏/取消收藏操作在两个 Tab 中都可用

---

## 影响分析

### 受影响的文件
1. **路由配置**: `src/App.tsx` - 注释 /dashboard 路由，修改默认路由
2. **导航菜单**: `src/components/layout/Header.tsx` - 移除「我的组合」导航项
3. **标的市场页面**: `src/pages/symbols/SymbolListPage.tsx` - 添加 Tabs 组件
4. **登录页面**: `src/pages/auth/LoginPage.tsx` - 修改登录成功跳转路径
5. **注册页面**: `src/pages/auth/RegisterPage.tsx` - 修改注册成功跳转路径
6. **路由守卫**: `src/components/common/ProtectedRoute.tsx` - 修改默认重定向路径

### 不受影响的部分
- 组合相关的代码保留但注释，不删除
- symbolStore 的收藏功能保持不变
- Mock 数据保持不变

---

## 技术设计

### UI 设计

#### 标的市场页面布局
```
+--------------------------------------------------+
|  Header (导航：标的市场 | 登出)                     |
+--------------------------------------------------+
|  标的市场                                          |
|  [Tab: 全部标的 | 我的自选]                        |
|  [搜索框: 搜索标的代码或名称]                       |
+--------------------------------------------------+
|  代码  |  名称  |  市场  |  价格  |  涨跌幅  |  收藏  |
|  AAPL | Apple |  US  | $150 |  +2.5% |   ⭐   |
|  ...                                              |
+--------------------------------------------------+
```

### Tab 切换逻辑
```typescript
// Tab 1: 全部标的
const allSymbols = useSymbolStore(state => state.allSymbols)

// Tab 2: 我的自选
const favoriteSymbolIds = useSymbolStore(state => state.favoriteSymbolIds)
const myFavorites = allSymbols.filter(s => favoriteSymbolIds.includes(s.id))
```

### 路由变更
```typescript
// 修改前
<Route path="/" element={<Navigate to="/dashboard" />} />

// 修改后
<Route path="/" element={<Navigate to="/symbols" />} />
```

---

## 实施步骤

### 第一步：修改路由配置
1. 注释 /dashboard 路由
2. 修改根路径重定向到 /symbols
3. 修改 404 重定向到 /symbols

### 第二步：更新导航菜单
1. 移除「我的组合」导航项
2. 只保留「标的市场」

### 第三步：修改登录/注册跳转
1. 登录成功跳转到 /symbols
2. 注册成功跳转到 /symbols

### 第四步：添加 Tabs 组件
1. 在 SymbolListPage 中添加 Tabs
2. 实现「全部标的」Tab
3. 实现「我的自选」Tab
4. 共享搜索和表格逻辑

### 第五步：测试
1. 测试登录后跳转
2. 测试 Tab 切换
3. 测试收藏功能在两个 Tab 中的表现
4. 测试搜索在两个 Tab 中的表现

---

## 验收标准

- [ ] /dashboard 路由已注释（代码保留）
- [ ] 登录后自动跳转到 /symbols
- [ ] Header 中只有「标的市场」导航项
- [ ] 标的市场页面有两个 Tab
- [ ] 「全部标的」Tab 显示所有 52 个标的
- [ ] 「我的自选」Tab 只显示已收藏的标的
- [ ] 搜索功能在两个 Tab 中都正常工作
- [ ] 收藏/取消收藏在两个 Tab 中都可用
- [ ] 在「我的自选」Tab 中取消收藏后，标的从列表中消失
- [ ] Tab 切换流畅，无卡顿

---

## 工作量估算
- **开发时间**: 30-45 分钟
- **测试时间**: 15 分钟
- **总计**: 45-60 分钟

---

## 风险和依赖
- **风险**: 低风险，主要是 UI 调整
- **依赖**: 现有的 symbolStore 收藏功能

---

## 批准状态
- [x] 需求确认
- [x] 技术方案审核
- [x] 开始实施
