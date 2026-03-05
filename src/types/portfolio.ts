// 组合类型
export interface Portfolio {
  id: string
  userId: string
  name: string
  description?: string
  createdAt: string
  symbolCount: number
}

// 创建组合请求
export interface CreatePortfolioRequest {
  name: string
  description?: string
}

// 更新组合请求
export interface UpdatePortfolioRequest {
  name?: string
  description?: string
}
