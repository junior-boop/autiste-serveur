import { Hono } from 'hono'
import { createModels } from '../../utils/tables'

type Bindings = { DB: D1Database }

const app = new Hono<{ Bindings: Bindings }>()

app.get('/', async (c) => {
  const { News } = createModels(c.env.DB)
  const results = await News.findAll({
    where: { published: 1 },
    orderBy: [
      { column: 'priority', direction: 'DESC' },
      { column: 'published_at', direction: 'DESC' },
    ],
  })
  return c.json(results)
})

app.get('/all', async (c) => {
  const { News } = createModels(c.env.DB)
  const results = await News.findAll({
    orderBy: { column: 'published_at', direction: 'DESC' },
  })
  return c.json(results)
})

app.get('/:id', async (c) => {
  const { News } = createModels(c.env.DB)
  const row = await News.findById(c.req.param('id'))
  if (!row) return c.json({ error: 'Introuvable' }, 404)
  return c.json(row)
})

export default app
