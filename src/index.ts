import { Hono } from 'hono'
import { cors } from 'hono/cors'
import media from './routes/media'
import bigHero from './routes/big-hero'
import news from './routes/news'
import gallery from './routes/gallery'
import events from './routes/events'
import contacts from './routes/contacts'
import associations from './routes/associations'
import experts from './routes/experts'
import track from './routes/track'
import admin from './routes/admin/index'
import { initDatabase } from '../utils/tables'

type Bindings = {
  DB: D1Database
  MEDIA: R2Bucket
  CACHE: KVNamespace
  ADMIN_SECRET: string
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('*', cors({ origin: '*' }))

// Initialise toutes les tables une seule fois par instance Worker
let dbReady = false
app.use('*', async (c, next) => {
  if (!dbReady) {
    await initDatabase(c.env.DB)
    dbReady = true
  }
  await next()
})

app.onError((err, c) => {
  console.error('[Hono error]', err.message)
  return c.json({ error: err.message }, 500)
})

app.route('/api/media', media)
app.route('/api/big-hero', bigHero)
app.route('/api/news', news)
app.route('/api/gallery', gallery)
app.route('/api/events', events)
app.route('/api/contacts', contacts)
app.route('/api/associations', associations)
app.route('/api/experts', experts)
app.route('/api/track', track)
app.route('/admin', admin)

app.get('/', (c) => c.json({ status: 'ok' }))

export default app
