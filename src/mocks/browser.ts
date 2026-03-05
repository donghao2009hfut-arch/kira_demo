import { setupWorker } from 'msw/browser'
import { authHandlers } from './handlers/auth'
import { portfolioHandlers } from './handlers/portfolio'
import { symbolHandlers } from './handlers/symbol'

export const worker = setupWorker(...authHandlers, ...portfolioHandlers, ...symbolHandlers)
