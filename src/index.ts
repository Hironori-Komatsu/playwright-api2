import { Hono } from 'hono'
import { serve } from '@hono/node-server'

const app = new Hono()

app.get('/', (c) => c.text('Hello Hono'))

app.post('/ping',(c) => c.text('pong'))

app.post('/echo-text', async (c) => {
    const text = await c.req.text()
    return c.text(text)
})

app.post('/echo-json', async(c) => {
    const data = await c.req.json()
    return c.json(data)
}) 

serve({
    fetch: app.fetch,
    port: 3000,
    hostname: '127.0.0.1',
})

console.log('Server running at http://127.0.0.1:3000')
