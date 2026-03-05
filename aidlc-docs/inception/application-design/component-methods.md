# 组件方法签名

本文档定义了各组件的方法签名和接口。详细的业务逻辑将在构建阶段的功能设计中定义。

---

## 页面组件方法

### LoginPage

```typescript
// 组件 Props
interface LoginPageProps {}

// 内部方法
const LoginPage: React.FC<LoginPageProps> = () => {
  // 处理登录表单提交
  const handleLogin = async (values: LoginFormValues) => Promise<void>
  
  // 导航到注册页
  const navigateToRegister = () => void
  
  return // JSX
}

// 表单值类型
interface LoginFormValues {
  username: string;
  password: string;
}
```

---

### RegisterPage

```typescript
// 组件 Props
interface RegisterPageProps {}

// 内部方法
const RegisterPage: React.FC<RegisterPageProps> = () => {
  // 处理注册表单提交
  const handleRegister = async (values: RegisterFormValues) => Promise<void>
  
  // 导航到登录页
  const navigateToLogin = () => void
  
  return // JSX
}

// 表单值类型
interface RegisterFormValues {
  username: string;
  password: string;
  email?: string;
}
```

---

### DashboardPage

```typescript
// 组件 Props
interface DashboardPageProps {}

// 内部方法
const DashboardPage: React.FC<DashboardPageProps> = () => {
  // 加载组合列表
  const loadPortfolios = async () => Promise<void>
  
  // 打开创建组合对话框
  const handleCreatePortfolio = () => void
  
  // 创建新组合
  const handleSubmitPortfolio = async (values: CreatePortfolioRequest) => Promise<void>
  
  // 查看组合详情
  const handleViewPortfolio = (id: string) => void
  
  // 重命名组合
  const handleRenamePortfolio = async (id: string, name: string) => Promise<void>
  
  // 删除组合
  const handleDeletePortfolio = async (id: string) => Promise<void>
  
  return // JSX
}
```

---

### PortfolioDetailPage

```typescript
// 组件 Props
interface PortfolioDetailPageProps {}

// 内部方法
const PortfolioDetailPage: React.FC<PortfolioDetailPageProps> = () => {
  // 从路由参数获取组合 ID
  const portfolioId = useParams<{ id: string }>().id
  
  // 加载组合详情
  const loadPortfolio = async (id: string) => Promise<void>
  
  // 加载组合内的标的列表
  const loadSymbols = async (portfolioId: string) => Promise<void>
  
  // 添加标的到组合
  const handleAddSymbol = async (symbolCode: string) => Promise<void>
  
  // 从组合删除标的
  const handleDeleteSymbol = async (symbolId: string) => Promise<void>
  
  // 排序标的列表
  const handleSort = (field: string, order: 'asc' | 'desc') => void
  
  // 返回到仪表板
  const navigateToDashboard = () => void
  
  return // JSX
}
```

---

## 可复用组件方法

### Layout

```typescript
// 组件 Props
interface LayoutProps {
  children: React.ReactNode;
}

// 组件实现
const Layout: React.FC<LayoutProps> = ({ children }) => {
  return // JSX
}
```

---

### Header

```typescript
// 组件 Props
interface HeaderProps {}

// 内部方法
const Header: React.FC<HeaderProps> = () => {
  // 获取当前用户信息
  const user = useAuthStore(state => state.user)
  
  // 处理登出
  const handleLogout = async () => Promise<void>
  
  return // JSX
}
```

---

### PortfolioCard

```typescript
// 组件 Props
interface PortfolioCardProps {
  portfolio: Portfolio;
  onView: (id: string) => void;
  onRename: (id: string) => void;
  onDelete: (id: string) => void;
}

// 内部方法
const PortfolioCard: React.FC<PortfolioCardProps> = ({
  portfolio,
  onView,
  onRename,
  onDelete
}) => {
  // 处理查看操作
  const handleView = () => onView(portfolio.id)
  
  // 处理重命名操作
  const handleRename = () => onRename(portfolio.id)
  
  // 处理删除操作（带确认）
  const handleDelete = () => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除组合"${portfolio.name}"吗？`,
      onOk: () => onDelete(portfolio.id)
    })
  }
  
  return // JSX
}
```

---

### PortfolioForm

```typescript
// 组件 Props
interface PortfolioFormProps {
  initialValues?: Partial<Portfolio>;
  onSubmit: (values: CreatePortfolioRequest) => void;
  onCancel: () => void;
}

// 内部方法
const PortfolioForm: React.FC<PortfolioFormProps> = ({
  initialValues,
  onSubmit,
  onCancel
}) => {
  // 表单实例
  const [form] = Form.useForm()
  
  // 处理表单提交
  const handleFinish = (values: CreatePortfolioRequest) => {
    onSubmit(values)
    form.resetFields()
  }
  
  // 处理取消
  const handleCancel = () => {
    form.resetFields()
    onCancel()
  }
  
  return // JSX
}
```

---

### PortfolioList

```typescript
// 组件 Props
interface PortfolioListProps {
  portfolios: Portfolio[];
  loading: boolean;
  onView: (id: string) => void;
  onRename: (id: string) => void;
  onDelete: (id: string) => void;
}

// 组件实现
const PortfolioList: React.FC<PortfolioListProps> = ({
  portfolios,
  loading,
  onView,
  onRename,
  onDelete
}) => {
  // 渲染空状态
  if (!loading && portfolios.length === 0) {
    return <Empty description="暂无组合" />
  }
  
  return // JSX
}
```

---

### SymbolTable

```typescript
// 组件 Props
interface SymbolTableProps {
  symbols: Symbol[];
  loading: boolean;
  onDelete: (symbolId: string) => void;
  onSort: (field: string, order: 'asc' | 'desc') => void;
}

// 内部方法
const SymbolTable: React.FC<SymbolTableProps> = ({
  symbols,
  loading,
  onDelete,
  onSort
}) => {
  // 表格列定义
  const columns = [
    {
      title: '代码',
      dataIndex: 'code',
      key: 'code',
      sorter: true
    },
    {
      title: '名称',
      dataIndex: 'name',
      key: 'name'
    },
    {
      title: '价格',
      dataIndex: 'price',
      key: 'price',
      sorter: true,
      render: (price: number) => `$${price.toFixed(2)}`
    },
    {
      title: '涨跌幅',
      dataIndex: 'changePercent',
      key: 'changePercent',
      sorter: true,
      render: (percent: number) => renderChangePercent(percent)
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record: Symbol) => renderActions(record)
    }
  ]
  
  // 渲染涨跌幅（带颜色）
  const renderChangePercent = (percent: number) => JSX.Element
  
  // 渲染操作按钮
  const renderActions = (symbol: Symbol) => JSX.Element
  
  // 处理表格变化（排序）
  const handleTableChange = (pagination, filters, sorter) => void
  
  return // JSX
}
```

---

### SymbolSearch

```typescript
// 组件 Props
interface SymbolSearchProps {
  portfolioId: string;
  onAdd: (symbolCode: string) => void;
}

// 内部方法
const SymbolSearch: React.FC<SymbolSearchProps> = ({
  portfolioId,
  onAdd
}) => {
  // 搜索关键词
  const [searchText, setSearchText] = useState('')
  
  // 搜索结果
  const [searchResults, setSearchResults] = useState<Symbol[]>([])
  
  // 加载状态
  const [loading, setLoading] = useState(false)
  
  // 处理搜索输入变化
  const handleSearch = async (value: string) => Promise<void>
  
  // 处理选择标的
  const handleSelect = (symbolCode: string) => {
    onAdd(symbolCode)
    setSearchText('')
    setSearchResults([])
  }
  
  // 防抖搜索
  const debouncedSearch = useMemo(
    () => debounce(handleSearch, 300),
    []
  )
  
  return // JSX
}
```

---

### SymbolRow

```typescript
// 组件 Props
interface SymbolRowProps {
  symbol: Symbol;
  onDelete: (symbolId: string) => void;
}

// 内部方法
const SymbolRow: React.FC<SymbolRowProps> = ({
  symbol,
  onDelete
}) => {
  // 价格变动动画状态
  const [priceAnimation, setPriceAnimation] = useState<'up' | 'down' | null>(null)
  
  // 监听价格变化，触发动画
  useEffect(() => {
    // 价格变化动画逻辑
  }, [symbol.price])
  
  // 处理删除
  const handleDelete = () => onDelete(symbol.id)
  
  return // JSX
}
```

---

### ProtectedRoute

```typescript
// 组件 Props
interface ProtectedRouteProps {
  children: React.ReactNode;
}

// 组件实现
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  // 获取认证状态
  const isAuthenticated = useAuthStore(state => state.isAuthenticated)
  
  // 未认证则重定向到登录页
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  return <>{children}</>
}
```

---

### Loading

```typescript
// 组件 Props
interface LoadingProps {
  tip?: string;
}

// 组件实现
const Loading: React.FC<LoadingProps> = ({ tip = '加载中...' }) => {
  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <Spin size="large" tip={tip} />
    </div>
  )
}
```

---

### ErrorBoundary

```typescript
// 组件 Props
interface ErrorBoundaryProps {
  children: React.ReactNode;
}

// 组件 State
interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

// 类组件实现
class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }
  
  // 捕获错误
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }
  
  // 记录错误
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('ErrorBoundary caught:', error, errorInfo)
  }
  
  // 重置错误状态
  handleReset = (): void => {
    this.setState({ hasError: false, error: undefined })
  }
  
  render() {
    if (this.state.hasError) {
      return // 错误页面 JSX
    }
    
    return this.props.children
  }
}
```

---

## App 根组件

```typescript
// 组件实现
const App: React.FC = () => {
  // 初始化 MSW
  useEffect(() => {
    if (import.meta.env.DEV) {
      // 启动 MSW worker
      worker.start()
    }
  }, [])
  
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          {/* 公开路由 */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* 受保护路由 */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout>
                  <DashboardPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/portfolio/:id"
            element={
              <ProtectedRoute>
                <Layout>
                  <PortfolioDetailPage />
                </Layout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
```

---

## 自定义 Hooks

### useAuth

```typescript
// 认证相关的自定义 Hook
const useAuth = () => {
  const { user, isAuthenticated, login, logout, register } = useAuthStore()
  
  return {
    user,
    isAuthenticated,
    login,
    logout,
    register
  }
}
```

---

### usePortfolios

```typescript
// 组合管理相关的自定义 Hook
const usePortfolios = () => {
  const {
    portfolios,
    loading,
    fetchPortfolios,
    createPortfolio,
    updatePortfolio,
    deletePortfolio
  } = usePortfolioStore()
  
  return {
    portfolios,
    loading,
    fetchPortfolios,
    createPortfolio,
    updatePortfolio,
    deletePortfolio
  }
}
```

---

### useSymbols

```typescript
// 标的管理相关的自定义 Hook
const useSymbols = (portfolioId: string) => {
  const {
    symbols,
    loading,
    fetchSymbols,
    addSymbol,
    removeSymbol,
    searchSymbols,
    startPriceUpdate,
    stopPriceUpdate
  } = useSymbolStore()
  
  // 组件挂载时开始价格更新
  useEffect(() => {
    startPriceUpdate()
    return () => stopPriceUpdate()
  }, [])
  
  return {
    symbols,
    loading,
    fetchSymbols,
    addSymbol,
    removeSymbol,
    searchSymbols
  }
}
```

---

## 工具函数

### formatPrice

```typescript
// 格式化价格显示
export const formatPrice = (price: number): string => {
  return `$${price.toFixed(2)}`
}
```

---

### formatPercent

```typescript
// 格式化百分比显示
export const formatPercent = (percent: number): string => {
  const sign = percent >= 0 ? '+' : ''
  return `${sign}${percent.toFixed(2)}%`
}
```

---

### getChangeColor

```typescript
// 根据涨跌获取颜色
export const getChangeColor = (change: number): string => {
  if (change > 0) return '#cf1322' // 红色（上涨）
  if (change < 0) return '#3f8600' // 绿色（下跌）
  return '#000000' // 黑色（持平）
}
```

---

### debounce

```typescript
// 防抖函数
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}
```

---

## 类型定义引用

所有组件使用的类型定义位于 `src/types/` 目录：
- `types/auth.ts` - 用户和认证相关类型
- `types/portfolio.ts` - 组合相关类型
- `types/symbol.ts` - 标的相关类型
- `types/api.ts` - API 响应类型
- `types/store.ts` - Store 状态类型
