import { Hono } from 'hono'
import { createModels } from '../../utils/tables'

type Bindings = { DB: D1Database }

const app = new Hono<{ Bindings: Bindings }>()

app.get('/', async (c) => {
  const { BigHero } = createModels(c.env.DB)
  const page = c.req.query('page')
  const rows = await BigHero.findAll()
  const active = rows.filter((h) => h.active === 1)

  if (page) {
    return c.json(active.find((h) => h.page === page) ?? null)
  }
  return c.json(active)
})

export default app
