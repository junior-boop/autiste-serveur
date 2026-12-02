import { Hono } from 'hono'
import { createModels } from '../../../utils/tables'

type Bindings = { DB: D1Database }

const app = new Hono<{ Bindings: Bindings }>()

app.get('/pages', async (c) => {
  const { orm } = createModels(c.env.DB)
  const limit = Math.min(Number(c.req.query('limit') ?? '10'), 500)
  const results = await orm.query<{ path: string; count: number }>(
    `SELECT path, COUNT(*) as count FROM site_visits GROUP BY path ORDER BY count DESC LIMIT ?`,
    [limit],
  )
  return c.json(results)
})

app.get('/countries', async (c) => {
  const { orm } = createModels(c.env.DB)
  const limit = Math.min(Number(c.req.query('limit') ?? '10'), 500)
  const results = await orm.query<{ country: string | null; count: number }>(
    `SELECT country, COUNT(*) as count FROM site_visits GROUP BY country ORDER BY count DESC LIMIT ?`,
    [limit],
  )
  return c.json(results)
})

export default app
