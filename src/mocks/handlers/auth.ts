import { http, HttpResponse } from 'msw'
import { mockUsers } from '../data/users'

export const authHandlers = [
  // 注册
  http.post('/api/auth/register', async ({ request }) => {
    const body = (await request.json()) as { email: string; password: string }
    const { email, password } = body

    // 检查邮箱是否已存在
    const existingUser = mockUsers.find((u) => u.email === email)
    if (existingUser) {
      return HttpResponse.json({ message: '该邮箱已被注册' }, { status: 400 })
    }

    // 创建新用户
    const newUser = {
      id: Date.now().toString(),
      email,
      password,
      createdAt: new Date().toISOString(),
    }
    mockUsers.push(newUser)

    // 生成 Token
    const token = `mock-token-${newUser.id}`

    return HttpResponse.json({
      user: { id: newUser.id, email: newUser.email, createdAt: newUser.createdAt },
      token,
    })
  }),

  // 登录
  http.post('/api/auth/login', async ({ request }) => {
    const body = (await request.json()) as { email: string; password: string }
    const { email, password } = body

    // 查找用户
    const user = mockUsers.find((u) => u.email === email && u.password === password)

    if (!user) {
      return HttpResponse.json({ message: '邮箱或密码错误' }, { status: 401 })
    }

    // 生成 Token
    const token = `mock-token-${user.id}`

    return HttpResponse.json({
      user: { id: user.id, email: user.email, createdAt: user.createdAt },
      token,
    })
  }),
]
