import { Hono } from 'hono'
import { createModels, type BigHero } from '../../../utils/tables'

type Bindings = { DB: D1Database }

const app = new Hono<{ Bindings: Bindings }>()

app.get('/', async (c) => {
  const { BigHero } = createModels(c.env.DB)
  const rows = await BigHero.findAll()
  return c.json(rows)
})

app.post('/', async (c) => {
  const { BigHero } = createModels(c.env.DB)
  const form = await c.req.formData()
  const page = (form.get('page') as string) || ''
  const now  = new Date().toISOString()

  if (!page) return c.json({ error: 'La page est obligatoire' }, 400)

  const existing = await BigHero.findAll()
  if (existing.some((h) => h.page === page)) {
    return c.json({ error: 'Cette page a déjà un hero associé' }, 400)
  }

  const created = await BigHero.create({
    page,
    title:     (form.get('title') as string) || '',
    subtitle1: (form.get('subtitle1') as string) || null,
    subtitle2: (form.get('subtitle2') as string) || null,
    image:     (form.get('image') as string) || null,
    active:    form.get('active') === 'false' ? 0 : 1,
    created_at: now,
    updated_at: now,
  })

  return c.json({ id: created.id }, 201)
})

app.put('/:id', async (c) => {
  const { BigHero } = createModels(c.env.DB)
  const id   = c.req.param('id')
  const form = await c.req.formData()
  const page = (form.get('page') as string) || ''
  const imageKey = (form.get('image') as string) || null

  if (!page) return c.json({ error: 'La page est obligatoire' }, 400)

  const existing = await BigHero.findAll()
  if (existing.some((h) => h.page === page && h.id !== id)) {
    return c.json({ error: 'Cette page a déjà un hero associé' }, 400)
  }

  const data: Partial<BigHero> = {
    page,
    title:      (form.get('title') as string) || '',
    subtitle1:  (form.get('subtitle1') as string) || null,
    subtitle2:  (form.get('subtitle2') as string) || null,
    active:     form.get('active') === 'false' ? 0 : 1,
    updated_at: new Date().toISOString(),
  }
  if (imageKey !== null) data.image = imageKey

  await BigHero.update(id, data)
  return c.json({ success: true })
})

app.delete('/:id', async (c) => {
  const { BigHero } = createModels(c.env.DB)
  await BigHero.delete(c.req.param('id'))
  return c.json({ success: true })
})

export default app
