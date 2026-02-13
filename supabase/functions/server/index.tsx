import { Hono } from 'npm:hono'
import { cors } from 'npm:hono/cors'
import { logger } from 'npm:hono/logger'
import { createClient } from 'npm:@supabase/supabase-js'
import * as kv from './kv_store.tsx'

const app = new Hono()

app.use('*', logger(console.log))
app.use('*', cors())

const PROJECT_PREFIX = '/make-server-eb149e01'

// Contact form submission route
app.post(`${PROJECT_PREFIX}/contact`, async (c) => {
  try {
    const body = await c.req.json()
    const { name, email, message } = body

    if (!name || !email || !message) {
      return c.json({ error: 'Missing required fields' }, 400)
    }

    const timestamp = new Date().toISOString()
    const id = crypto.randomUUID()
    
    // Store message in KV store
    await kv.set(`contact:${id}`, {
      id,
      name,
      email,
      message,
      createdAt: timestamp
    })

    return c.json({ success: true, message: 'Message received successfully' })
  } catch (error) {
    console.error('Error processing contact form:', error)
    return c.json({ error: 'Internal server error' }, 500)
  }
})

Deno.serve(app.fetch)
