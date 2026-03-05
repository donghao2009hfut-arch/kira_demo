# 变更请求 CR-001: 标的列表页面

## 变更信息
- **CR ID**: CR-001
- **提交日期**: 2026-03-05
- **优先级**: 中
- **类型**: 功能增强
- **状态**: 分析中

---

## 变更描述

### 用户需求
增加一个独立的标的列表页面，展示所有可订阅的标的，用户可以搜索并收藏感兴趣的标的。

### 详细说明
1. **新增页面**：创建一个独立的标的列表页面（路由：`/symbols`）
2. **数据展示**：显示所有可订阅的标的（完整的标的池，约 50+ 个）
3. **搜索功能**：支持按代码或名称搜索标的
4. **收藏功能**：
   - 用户可以收藏/取消收藏标的
   - 收藏状态持久化到 localStorage
   - 显示收藏状态（已收藏/未收藏）
5. **数据来源**：使用静态 Mock 数据（扩展现有的 symbols.ts）

---

## 影响分析

### 受影响的组件
1. **新增页面**：`src/pages/symbols/SymbolListPage.tsx`
2. **新增组件**：`src/components/symbol/SymbolListTable.tsx`（可选，或复用现有组件）
3. **路由配置**：`src/App.tsx` - 添加新路由
4. **导航菜单**：`src/components/layout/Header.tsx` - 添加导航链接
5. **状态管理**：扩展 `src/store/symbolStore.ts` - 添加收藏功能
6. **Mock 数据**：扩展 `src/mocks/data/symbols.ts` - 确保有足够的标的数据

### 受影响的文件数量
- 新增文件：1-2 个
- 修改文件：4-5 个

---

## 功能需求

### FR-CR001-1: 标的列表页面
- 路由路径：`/symbols`
- 页面标题：「标的市场」或「全部标的」
- 需要登录才能访问
- 显示所有可订阅的标的

### FR-CR001-2: 标的展示
- 以表格形式展示标的列表
- 显示字段：
  - 标的代码（Symbol Code）
  - 标的名称（Name）
  - 市场（Market：SH/SZ/US）
  - 当前价格（Price）
  - 涨跌幅（Change %）
  - 收藏状态（Favorite Icon）
- 涨跌幅用颜色区分（红涨绿跌）

### FR-CR001-3: 搜索功能
- 提供搜索输入框
- 支持按代码或名称实时搜索
- 搜索结果即时过滤显示

### FR-CR001-4: 收藏功能
- 每个标的右侧显示收藏按钮（星标图标）
- 点击收藏按钮切换收藏状态
- 已收藏：实心星标 + 黄色
- 未收藏：空心星标 + 灰色
- 收藏操作显示 Toast 提示
- 收藏数据持久化到 localStorage

### FR-CR001-5: 导航入口
- 在 Header 导航菜单中添加「标的市场」入口
- 在仪表板页面添加快捷入口（可选）

---

## 技术设计

### 数据模型扩展

#### 收藏标的模型
```typescript
interface FavoriteSymbol {
  userId: string;
  symbolId: string;
  favoritedAt: string;
}
```

#### localStorage 存储
```typescript
// 存储键名
const FAVORITES_STORAGE_KEY = 'favorite-symbols'

// 存储格式
{
  userId: {
    symbolIds: string[];
  }
}
```

### 状态管理扩展

#### symbolStore 新增方法
```typescript
interface SymbolStore {
  // 现有方法...
  
  // 新增方法
  favoriteSymbols: string[];  // 收藏的标的 ID 列表
  toggleFavorite: (symbolId: string) => void;
  isFavorite: (symbolId: string) => boolean;
  loadFavorites: () => void;
}
```

### 路由配置
```typescript
// src/App.tsx
<Route
  path="/symbols"
  element={
    <ProtectedRoute>
      <SymbolListPage />
    </ProtectedRoute>
  }
/>
```

---

## Mock 数据扩展

### 扩展 symbols.ts
确保至少有 50 个标的，包含：
- 美股：AAPL, GOOGL, MSFT, TSLA, AMZN, META, NVDA, etc.
- A股：600519（茅台）, 000001（平安银行）, 600036（招商银行）, etc.
- 港股：00700（腾讯）, 09988（阿里巴巴）, etc.

---

## UI 设计

### 页面布局
```
+--------------------------------------------------+
|  Header (导航：仪表板 | 标的市场 | 登出)           |
+--------------------------------------------------+
|  标的市场                                          |
|  [搜索框: 搜索标的代码或名称]                       |
+--------------------------------------------------+
|  代码  |  名称  |  市场  |  价格  |  涨跌幅  |  收藏  |
|  AAPL | Apple |  US  | $150 |  +2.5% |   ⭐   |
|  GOOGL| Google|  US  | $140 |  -1.2% |   ☆   |
|  ...                                              |
+--------------------------------------------------+
```

### 交互设计
1. **搜索**：输入时实时过滤
2. **收藏**：点击星标切换状态，显示 Toast
3. **排序**：点击列标题排序（可选）
4. **分页**：如果数据量大，添加分页（可选）

---

## 实现步骤

### 第一步：扩展 Mock 数据
1. 扩展 `src/mocks/data/symbols.ts`
2. 确保至少 50 个标的数据

### 第二步：扩展状态管理
1. 修改 `src/store/symbolStore.ts`
2. 添加收藏相关的 state 和 actions

### 第三步：创建页面组件
1. 创建 `src/pages/symbols/SymbolListPage.tsx`
2. 实现搜索和收藏功能

### 第四步：更新路由
1. 修改 `src/App.tsx`
2. 添加 `/symbols` 路由

### 第五步：添加导航
1. 修改 `src/components/layout/Header.tsx`
2. 添加「标的市场」导航链接

### 第六步：测试
1. 测试搜索功能
2. 测试收藏功能
3. 测试数据持久化

---

## 验收标准

- [ ] 可以访问 `/symbols` 页面
- [ ] 页面显示所有标的列表（50+ 个）
- [ ] 搜索功能正常工作
- [ ] 可以收藏/取消收藏标的
- [ ] 收藏状态正确显示（星标图标）
- [ ] 收藏操作显示 Toast 提示
- [ ] 刷新页面后收藏状态保持
- [ ] Header 中有「标的市场」导航链接
- [ ] 响应式设计在移动端正常显示

---

## 工作量估算
- **开发时间**: 2-3 小时
- **测试时间**: 30 分钟
- **总计**: 2.5-3.5 小时

---

## 风险和依赖
- **风险**: 无重大风险
- **依赖**: 现有的 symbolStore 和 Mock 数据结构

---

## 批准状态
- [ ] 需求确认
- [ ] 技术方案审核
- [ ] 开始实施
