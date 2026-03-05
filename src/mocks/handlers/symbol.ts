import { http, HttpResponse } from 'msw'
import { mockSymbols, portfolioSymbolsMap } from '../data/symbols'
import type { SymbolDetail } from '@/types/symbol'

// 模拟价格波动（每次请求随机微调）
const simulatePriceChange = () => {
  return mockSymbols.map((symbol) => {
    const priceDelta = (Math.random() - 0.5) * 0.004 // ±0.2% 价格波动
    const newPrice = Number((symbol.currentPrice * (1 + priceDelta)).toFixed(2))
    const newChange = Number((symbol.change + (Math.random() - 0.5) * 0.1).toFixed(2))
    const newChangePercent = Number((symbol.changePercent + (Math.random() - 0.5) * 0.2).toFixed(2))
    const newVolume = Math.floor(symbol.volume * (1 + (Math.random() - 0.5) * 0.05))
    const newTurnover = Number((newPrice * newVolume).toFixed(0))

    return {
      ...symbol,
      currentPrice: newPrice,
      change: newChange,
      changePercent: newChangePercent,
      volume: newVolume,
      turnover: newTurnover,
    }
  })
}

export const symbolHandlers = [
  // 获取所有标的（带价格模拟）
  http.get('/api/symbols/:id', ({ params }) => {
    const { id } = params as { id: string }
    const symbol = mockSymbols.find((s) => s.id === id)
    if (!symbol) return HttpResponse.json({ error: 'Not found' }, { status: 404 })

    // 基于现有数据生成详情字段
    const detail: SymbolDetail = {
      ...symbol,
      open: Number((symbol.currentPrice * (1 + (Math.random() - 0.5) * 0.01)).toFixed(2)),
      prevClose: Number((symbol.currentPrice - symbol.change).toFixed(2)),
      high: Number((symbol.currentPrice * (1 + Math.random() * 0.015)).toFixed(2)),
      low: Number((symbol.currentPrice * (1 - Math.random() * 0.015)).toFixed(2)),
      week52High: Number((symbol.currentPrice * (1 + Math.random() * 0.4)).toFixed(2)),
      week52Low: Number((symbol.currentPrice * (1 - Math.random() * 0.35)).toFixed(2)),
      avgPrice: Number((symbol.currentPrice * (1 + (Math.random() - 0.5) * 0.005)).toFixed(2)),
      totalShares: Math.floor(symbol.marketCap / symbol.currentPrice),
      floatShares: Math.floor(symbol.marketCap / symbol.currentPrice * 0.85),
      floatMarketCap: Math.floor(symbol.marketCap * 0.85),
      peForward: symbol.pe ? Number((symbol.pe * 0.9).toFixed(2)) : null,
      pb: Number((2 + Math.random() * 8).toFixed(2)),
      eps: symbol.pe ? Number((symbol.currentPrice / symbol.pe).toFixed(2)) : null,
      amplitude: Number((Math.random() * 3).toFixed(2)),
      volRatio: Number((0.5 + Math.random() * 2).toFixed(2)),
      industry: ['互联网零售', '半导体', '软件服务', '金融科技', '云计算', '电动汽车', '消费电子'][Math.floor(Math.random() * 7)],
      description: `${symbol.name} 是一家在纳斯达克上市的公司，主营业务涵盖多个领域，致力于为全球客户提供优质产品和服务。`,
    }
    return HttpResponse.json(detail)
  }),


  http.get('/api/symbols', () => {
    const updatedSymbols = simulatePriceChange()
    return HttpResponse.json(updatedSymbols)
  }),

  http.get('/api/symbols/search', ({ request }) => {
    const url = new URL(request.url)
    const query = url.searchParams.get('q') || ''
    const results = mockSymbols.filter(
      (s) => s.code.toLowerCase().includes(query.toLowerCase()) ||
             s.name.toLowerCase().includes(query.toLowerCase())
    )
    return HttpResponse.json(results.slice(0, 10))
  }),

  http.get('/api/portfolios/:id/symbols', ({ params }) => {
    const { id } = params as { id: string }
    const symbolIds = portfolioSymbolsMap[id] || []
    const symbols = symbolIds.map((sid) => mockSymbols.find((s) => s.id === sid)).filter(Boolean)
    return HttpResponse.json(symbols)
  }),

  http.post('/api/portfolios/:id/symbols', async ({ params, request }) => {
    const { id } = params as { id: string }
    const body = (await request.json()) as { symbolCode: string }
    if (!portfolioSymbolsMap[id]) {
      portfolioSymbolsMap[id] = []
    }
    const symbol = mockSymbols.find((s) => s.code === body.symbolCode)
    if (symbol && !portfolioSymbolsMap[id].includes(symbol.id)) {
      portfolioSymbolsMap[id].push(symbol.id)
    }
    return HttpResponse.json({ success: true })
  }),

  http.delete('/api/portfolios/:portfolioId/symbols/:symbolId', ({ params }) => {
    const { portfolioId, symbolId } = params as { portfolioId: string; symbolId: string }
    if (portfolioSymbolsMap[portfolioId]) {
      portfolioSymbolsMap[portfolioId] = portfolioSymbolsMap[portfolioId].filter((id) => id !== symbolId)
    }
    return HttpResponse.json({ success: true })
  }),
]
