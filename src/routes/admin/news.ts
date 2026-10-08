import { Hono } from 'hono'
import { logActivity } from '../../lib/activity'
import { createModels, type News } from '../../../utils/tables'
import { resolveSlug } from '../../../utils/slug'

type Bindings = { DB: D1Database }

const app = new Hono<{ Bindings: Bindings }>()

// Niveaux de priorité : 0 = normal, 1 = moyennement important, 2 = très important
// Affichage front limité à 1 article "très important" et 3 "moyennement important" à la fois.
const HERO_LIMIT = 1
const MODERATE_LIMIT = 3

function parsePriority(value: unknown): number {
  const n = Number(value)
  return n === 1 || n === 2 ? n : 0
}

// Signale (au lieu de rétrograder silencieusement) quand une limite d'affichage est atteinte
async function checkPriorityLimit(News: ReturnType<typeof createModels>['News'], priority: number, excludeId?: string): Promise<string | null> {
  if (priority === 2) {
    const existing = await News.findAll({ where: { priority: 2 } })
    const other = existing.find((n) => n.id !== excludeId)
    if (other) {
      return `Un article est déjà en position « Très important » : "${other.title}". Repassez-le à un autre niveau avant d'en choisir un nouveau.`
    }
  }
  if (priority === 1) {
    const existing = await News.findAll({ where: { priority: 1 } })
    const others = existing.filter((n) => n.id !== excludeId)
    if (others.length >= MODERATE_LIMIT) {
      return `${MODERATE_LIMIT} articles sont déjà en position « Moyennement important ». Repassez-en un en Normal avant d'en ajouter un nouveau.`
    }
  }
  return null
}

app.post('/', async (c) => {
  const { News } = createModels(c.env.DB)
  const form = await c.req.formData()
  const title = form.get('title') as string
  const coverKey = (form.get('cover_image') as string) || null
  const specialistImageKey = (form.get('specialist_image') as string) || null
  const priority = parsePriority(form.get('priority'))
  const now = new Date().toISOString()

  const limitError = await checkPriorityLimit(News, priority)
  if (limitError) return c.json({ error: limitError }, 409)

  const created = await News.create({
    title,
    slug: resolveSlug(form.get('slug') as string | null, title),
    excerpt: (form.get('excerpt') as string) || null,
    content: (form.get('content') as string) || null,
    cover_image: coverKey,
    author: (form.get('author') as string) || null,
    category: (form.get('category') as string) || null,
    published: form.get('published') === 'true' ? 1 : 0,
    published_at: (form.get('published_at') as string) || now,
    priority,
    quote: (form.get('quote') as string) || null,
    specialist_image: specialistImageKey,
    created_at: now,
    updated_at: now,
  })

  await logActivity(c.env.DB, 'create', 'news', created.id, title, coverKey)
  return c.json({ id: created.id }, 201)
})

app.put('/:id', async (c) => {
  const { News } = createModels(c.env.DB)
  const id = c.req.param('id')
  const form = await c.req.formData()
  const title = form.get('title') as string
  const coverKey = (form.get('cover_image') as string) || null
  const specialistImageKey = (form.get('specialist_image') as string) || null
  const priority = parsePriority(form.get('priority'))

  const limitError = await checkPriorityLimit(News, priority, id)
  if (limitError) return c.json({ error: limitError }, 409)

  const data: Partial<News> = {
    title,
    slug: resolveSlug(form.get('slug') as string | null, title),
    excerpt: (form.get('excerpt') as string) || null,
    content: (form.get('content') as string) || null,
    author: (form.get('author') as string) || null,
    category: (form.get('category') as string) || null,
    published: form.get('published') === 'true' ? 1 : 0,
    published_at: (form.get('published_at') as string) || null,
    priority,
    quote: (form.get('quote') as string) || null,
    updated_at: new Date().toISOString(),
  }
  if (coverKey !== null) data.cover_image = coverKey
  if (specialistImageKey !== null) data.specialist_image = specialistImageKey

  await News.update(id, data)
  await logActivity(c.env.DB, 'update', 'news', id, title, coverKey)
  return c.json({ success: true })
})

app.delete('/:id', async (c) => {
  const { News } = createModels(c.env.DB)
  const id = c.req.param('id')
  const entity = await News.findById(id)
  await News.delete(id)
  await logActivity(c.env.DB, 'delete', 'news', id, entity?.title ?? null, entity?.cover_image ?? null)
  return c.json({ success: true })
})

export default app
