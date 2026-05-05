import fastify from 'fastify'
import env from './env/index.js'

export const app = fastify()

app.get('/health', async () => {
  return {
    status: 'ok',
    env: env.NODE_ENV,
  }
})
