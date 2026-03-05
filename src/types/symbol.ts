// 标的类型
export interface Symbol {
  id: string
  code: string
  name: string
  market: 'US' | 'SH' | 'SZ' | 'HK'
  currentPrice: number
  change: number
  changePercent: number
  ytdPercent: number
  volume: number
  turnover: number
  turnoverRate: number
  pe: number | null
  dividendYield: number | null
  marketCap: number
}

// 标的详情（扩展字段）
export interface SymbolDetail extends Symbol {
  open: number          // 今开
  prevClose: number     // 昨收
  high: number          // 最高
  low: number           // 最低
  week52High: number    // 52周最高
  week52Low: number     // 52周最低
  avgPrice: number      // 均价
  totalShares: number   // 总股本
  floatShares: number   // 流通股本
  floatMarketCap: number // 流通市值
  peForward: number | null // 市盈动
  pb: number | null     // 市净率
  eps: number | null    // 收益TTM
  amplitude: number     // 振幅
  volRatio: number      // 量比
  industry: string      // 所属行业
  description: string   // 公司简介
}

// 组合-标的关联
export interface PortfolioSymbol {
  id: string
  portfolioId: string
  symbolId: string
  addedAt: string
}
