import { Hono } from 'hono'
import { adminAuth } from '../../middleware/auth'
import media from './media'
import activity from './activity'
import users from './users'
import newsletter from './newsletter'
import bigHero from './big-hero'
import news from './news'
import gallery from './gallery'
import events from './events'
import contacts from './contacts'
import associations from './associations'
import experts from './experts'
import advisors from './advisors'
import stats from './stats'

type Bindings = { DB: D1Database; MEDIA: R2Bucket; ADMIN_SECRET: string }

const admin = new Hono<{ Bindings: Bindings }>()

admin.use('*', adminAuth)

admin.route('/media', media)
admin.route('/activity', activity)
admin.route('/users', users)
admin.route('/newsletter', newsletter)
admin.route('/big-hero', bigHero)
admin.route('/news', news)
admin.route('/gallery', gallery)
admin.route('/events', events)
admin.route('/contacts', contacts)
admin.route('/associations', associations)
admin.route('/experts', experts)
admin.route('/advisors', advisors)
admin.route('/stats', stats)

export default admin
