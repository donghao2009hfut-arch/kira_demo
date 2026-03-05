import { http, HttpResponse } from 'msw'
import { mockPortfolios } from '../data/portfolios'

export const portfolioHandlers = [
  http.get('/api/portfolios', ({ request }) => {
    const authHeader = request.headers.get('Authorization')
    if (!authHeader) {
      return HttpResponse.json({ message: '未授权' }, { status: 401 })
    }
    return HttpResponse.json(mockPortfolios)
  }),

  http.post('/api/portfolios', async ({ request }) => {
    const body = (await request.json()) as { name: string; description?: string }
    const newPortfolio = {
      id: Date.now().toString(),
      userId: '1',
      name: body.name,
      description: body.description,
      createdAt: new Date().toISOString(),
      symbolCount: 0,
    }
    mockPortfolios.push(newPortfolio)
    return HttpResponse.json(newPortfolio)
  }),

  http.put('/api/portfolios/:id', async ({ params, request }) => {
    const { id } = params
    const body = (await request.json()) as { name?: string; description?: string }
    const portfolio = mockPortfolios.find((p) => p.id === id)
    if (!portfolio) {
      return HttpResponse.json({ message: '组合不存在' }, { status: 404 })
    }
    Object.assign(portfolio, body)
    return HttpResponse.json(portfolio)
  }),

  http.delete('/api/portfolios/:id', ({ params }) => {
    const { id } = params
    const index = mockPortfolios.findIndex((p) => p.id === id)
    if (index === -1) {
      return HttpResponse.json({ message: '组合不存在' }, { status: 404 })
    }
    mockPortfolios.splice(index, 1)
    return HttpResponse.json({ success: true })
  }),
]
