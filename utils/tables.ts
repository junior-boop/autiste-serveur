import { SimpleORM, UUIDModelFactory } from './simpleorm'

// ─── Types ──────────────────────────────────────────────────────────────────

export type HeroSection = {
  id: string
  page: string
  title: string
  subtitle: string | null
  image_desktop: string | null
  image_tablet: string | null
  image_mobile: string | null
  cta_label: string | null
  cta_url: string | null
  active: number
  display_order: number
  created_at: string
  updated_at: string
}

export type MediaFile = {
  id: string
  key: string
  filename: string
  content_type: string
  size: number
  folder: string
  media_type: string | null
  created_at: string
}

export type ActivityLog = {
  id: string
  action: string
  entity_type: string
  entity_id: string | null
  entity_name: string | null
  entity_image: string | null
  created_at: string
}

export type User = {
  id: string
  name: string
  email: string
  role: string
  active: number
  created_at: string
  updated_at: string
}

export type Newsletter = {
  id: string
  email: string
  name: string | null
  active: number
  subscribed_at: string
}

export type BigHeroSlide = {
  id: string
  title: string
  cta_label: string | null
  cta_url: string | null
  image_desktop: string | null
  image_mobile: string | null
  slide_order: number
  active: number
  created_at: string
  updated_at: string
}

export type News = {
  id: string
  title: string
  slug: string | null
  excerpt: string | null
  content: string | null
  cover_image: string | null
  author: string | null
  category: string | null
  published: number
  published_at: string | null
  priority: number
  quote: string | null
  specialist_image: string | null
  created_at: string
  updated_at: string
}

export type GalleryItem = {
  id: string
  title: string
  image_key: string
  description: string | null
  category: string | null
  display_order: number
  created_at: string
}

export type Event = {
  id: string
  title: string
  slug: string | null
  description: string | null
  location: string | null
  start_date: string | null
  end_date: string | null
  cover_image: string | null
  published: number
  created_at: string
  updated_at: string
}

export type ContactMessage = {
  id: string
  name: string
  email: string
  subject: string | null
  message: string
  read_status: number
  replied: number
  created_at: string
}

export type Association = {
  id: string
  name: string
  slug: string | null
  description: string | null
  album: string | null
  logo: string | null
  website: string | null
  email: string | null
  phone: string | null
  address: string | null
  city: string | null
  featured: number
  created_at: string
  updated_at: string
}

export type Expert = {
  id: string
  advisor_id: string | null
  slug: string | null
  advice_title: string | null
  advice_content: string | null
  featured: number
  published: number
  published_at: string | null
  created_at: string
  updated_at: string
  // Champs historiques conservés pour compatibilité (lecture seule)
  name?: string | null
  specialty?: string | null
  photo?: string | null
  bio?: string | null
  city?: string | null
  email?: string | null
  phone?: string | null
  category?: string | null
}

export type Advisor = {
  id: string
  name: string
  email: string | null
  phone: string | null
  facebook: string | null
  twitter: string | null
  photo: string | null
  created_at: string
  updated_at: string
}

// ─── Schémas SQL ─────────────────────────────────────────────────────────────

const heroSchema = {
  id: 'TEXT PRIMARY KEY',
  page: 'TEXT NOT NULL',
  title: 'TEXT NOT NULL',
  subtitle: 'TEXT',
  image_desktop: 'TEXT',
  image_tablet: 'TEXT',
  image_mobile: 'TEXT',
  cta_label: 'TEXT',
  cta_url: 'TEXT',
  active: 'INTEGER NOT NULL',
  display_order: 'INTEGER NOT NULL',
  created_at: 'DATETIME NOT NULL',
  updated_at: 'DATETIME NOT NULL',
}

const mediaSchema = {
  id: 'TEXT PRIMARY KEY',
  key: 'TEXT NOT NULL',
  filename: 'TEXT NOT NULL',
  content_type: 'TEXT NOT NULL',
  size: 'INTEGER NOT NULL',
  folder: 'TEXT NOT NULL',
  media_type: 'TEXT',
  created_at: 'DATETIME NOT NULL',
}

const activitySchema = {
  id: 'TEXT PRIMARY KEY',
  action: 'TEXT NOT NULL',
  entity_type: 'TEXT NOT NULL',
  entity_id: 'TEXT',
  entity_name: 'TEXT',
  entity_image: 'TEXT',
  created_at: 'DATETIME NOT NULL',
}

const userSchema = {
  id: 'TEXT PRIMARY KEY',
  name: 'TEXT NOT NULL',
  email: 'TEXT NOT NULL',
  role: 'TEXT NOT NULL',
  active: 'INTEGER NOT NULL',
  created_at: 'DATETIME NOT NULL',
  updated_at: 'DATETIME NOT NULL',
}

const newsletterSchema = {
  id: 'TEXT PRIMARY KEY',
  email: 'TEXT NOT NULL',
  name: 'TEXT',
  active: 'INTEGER NOT NULL',
  subscribed_at: 'DATETIME NOT NULL',
}

const bigHeroSchema = {
  id:            'TEXT PRIMARY KEY',
  title:         'TEXT NOT NULL',
  cta_label:     'TEXT',
  cta_url:       'TEXT',
  image_desktop: 'TEXT',
  image_mobile:  'TEXT',
  slide_order:   'INTEGER NOT NULL',
  active:        'INTEGER NOT NULL',
  created_at:    'DATETIME NOT NULL',
  updated_at:    'DATETIME NOT NULL',
}

const newsSchema = {
  id: 'TEXT PRIMARY KEY',
  title: 'TEXT NOT NULL',
  slug: 'TEXT',
  excerpt: 'TEXT',
  content: 'TEXT',
  cover_image: 'TEXT',
  author: 'TEXT',
  category: 'TEXT',
  published: 'INTEGER NOT NULL',
  published_at: 'TEXT',
  priority: 'INTEGER NOT NULL DEFAULT 0',
  quote: 'TEXT',
  specialist_image: 'TEXT',
  created_at: 'DATETIME NOT NULL',
  updated_at: 'DATETIME NOT NULL',
}

const gallerySchema = {
  id: 'TEXT PRIMARY KEY',
  title: 'TEXT NOT NULL',
  image_key: 'TEXT NOT NULL',
  description: 'TEXT',
  category: 'TEXT',
  display_order: 'INTEGER NOT NULL',
  created_at: 'DATETIME NOT NULL',
}

const eventSchema = {
  id: 'TEXT PRIMARY KEY',
  title: 'TEXT NOT NULL',
  slug: 'TEXT',
  description: 'TEXT',
  location: 'TEXT',
  start_date: 'TEXT',
  end_date: 'TEXT',
  cover_image: 'TEXT',
  published: 'INTEGER NOT NULL',
  created_at: 'DATETIME NOT NULL',
  updated_at: 'DATETIME NOT NULL',
}

const contactSchema = {
  id: 'TEXT PRIMARY KEY',
  name: 'TEXT NOT NULL',
  email: 'TEXT NOT NULL',
  subject: 'TEXT',
  message: 'TEXT NOT NULL',
  read_status: 'INTEGER NOT NULL',
  replied: 'INTEGER NOT NULL',
  created_at: 'DATETIME NOT NULL',
}

const associationSchema = {
  id: 'TEXT PRIMARY KEY',
  name: 'TEXT NOT NULL',
  slug: 'TEXT',
  description: 'TEXT',
  album: 'TEXT',
  logo: 'TEXT',
  website: 'TEXT',
  email: 'TEXT',
  phone: 'TEXT',
  address: 'TEXT',
  city: 'TEXT',
  featured: 'INTEGER NOT NULL',
  created_at: 'DATETIME NOT NULL',
  updated_at: 'DATETIME NOT NULL',
}

const expertSchema = {
  id: 'TEXT PRIMARY KEY',
  advisor_id: 'TEXT',
  name: 'TEXT',
  slug: 'TEXT',
  specialty: 'TEXT',
  photo: 'TEXT',
  bio: 'TEXT',
  city: 'TEXT',
  email: 'TEXT',
  phone: 'TEXT',
  advice_title: 'TEXT',
  advice_content: 'TEXT',
  category: 'TEXT',
  featured: 'INTEGER NOT NULL',
  published: 'INTEGER NOT NULL',
  published_at: 'TEXT',
  created_at: 'DATETIME NOT NULL',
  updated_at: 'DATETIME NOT NULL',
}

const advisorSchema = {
  id: 'TEXT PRIMARY KEY',
  name: 'TEXT NOT NULL',
  email: 'TEXT',
  phone: 'TEXT',
  facebook: 'TEXT',
  twitter: 'TEXT',
  photo: 'TEXT',
  created_at: 'DATETIME NOT NULL',
  updated_at: 'DATETIME NOT NULL',
}

// ─── Factory ─────────────────────────────────────────────────────────────────

export function createModels(db: D1Database) {
  const orm = new SimpleORM(db)
  const factory = new UUIDModelFactory(orm)

  return {
    orm,
    HeroSections:    factory.createUUIDModel<HeroSection>('hero_sections', heroSchema as any),
    MediaFiles:      factory.createUUIDModel<MediaFile>('media_files', mediaSchema as any),
    ActivityLogs:    factory.createUUIDModel<ActivityLog>('activity_log', activitySchema as any),
    Users:           factory.createUUIDModel<User>('users', userSchema as any),
    Newsletters:     factory.createUUIDModel<Newsletter>('newsletter', newsletterSchema as any),
    BigHeroSlides:   factory.createUUIDModel<BigHeroSlide>('big_hero_slides', bigHeroSchema as any),
    News:            factory.createUUIDModel<News>('news', newsSchema as any),
    GalleryItems:    factory.createUUIDModel<GalleryItem>('gallery', gallerySchema as any),
    Events:          factory.createUUIDModel<Event>('events', eventSchema as any),
    ContactMessages: factory.createUUIDModel<ContactMessage>('contacts', contactSchema as any),
    Associations:    factory.createUUIDModel<Association>('associations', associationSchema as any),
    Experts:         factory.createUUIDModel<Expert>('experts', expertSchema as any),
    Advisors:        factory.createUUIDModel<Advisor>('advisors', advisorSchema as any),
  }
}

// ─── Initialisation des tables ────────────────────────────────────────────────

export async function initDatabase(db: D1Database): Promise<void> {
  const models = createModels(db)

  await models.HeroSections.createTable()
  await models.MediaFiles.createTable()
  await models.ActivityLogs.createTable()
  await models.Users.createTable()
  await models.Newsletters.createTable()
  await models.BigHeroSlides.createTable()
  await models.News.createTable()
  await models.GalleryItems.createTable()
  await models.Events.createTable()
  await models.ContactMessages.createTable()
  await models.Associations.createTable()
  await models.Experts.createTable()
  await models.Advisors.createTable()

  // Migrations: colonnes ajoutées après la création initiale des tables
  await models.orm.addColumnIfNotExists('media_files', 'media_type', 'TEXT')
  await models.orm.addColumnIfNotExists('associations', 'album', 'TEXT')
  await models.orm.addColumnIfNotExists('experts', 'advisor_id', 'TEXT')
  await models.orm.addColumnIfNotExists('news', 'priority', 'INTEGER NOT NULL DEFAULT 0')
  await models.orm.addColumnIfNotExists('news', 'quote', 'TEXT')
  await models.orm.addColumnIfNotExists('news', 'specialist_image', 'TEXT')
}
