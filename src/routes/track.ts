import { Hono } from 'hono'
import { createModels } from '../../utils/tables'

type Bindings = { DB: D1Database }

const app = new Hono<{ Bindings: Bindings }>()

app.post('/', async (c) => {
  try {
    const body = await c.req.json()
    const path = typeof body?.path === 'string' ? body.path.slice(0, 255) : null
    if (!path) return c.json({ error: 'path requis' }, 400)

    const country = (c.req.raw as Request & { cf?: { country?: string } }).cf?.country ?? null
    const { SiteVisits } = createModels(c.env.DB)
    await SiteVisits.create({
      path,
      country,
      created_at: new Date().toISOString(),
    })
  } catch (_) {}

  return c.json({ success: true })
})

export default app
