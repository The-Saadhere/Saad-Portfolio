import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const dir = path.join(process.cwd(), 'content/posts')

export type PostMeta = {
  slug: string
  title: string
  description: string
  date: string // YYYY-MM-DD
  tags: string[]
  draft: boolean
  readingTime: number // minutes
}

function parse(slug: string) {
  const raw = fs.readFileSync(path.join(dir, `${slug}.mdx`), 'utf8')
  const { data, content } = matter(raw)

  // gray-matter turns an unquoted YAML date into a Date object, so normalise it
  const date =
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : String(data.date ?? '')

  const words = content.trim().split(/\s+/).length

  const meta: PostMeta = {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ''),
    date,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    draft: Boolean(data.draft),
    readingTime: Math.max(1, Math.round(words / 200)),
  }
  return { meta, content }
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => parse(f.replace(/\.mdx$/, '')).meta)
    .filter((p) => !p.draft)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
}

export function getPost(slug: string) {
  if (!fs.existsSync(path.join(dir, `${slug}.mdx`))) return null
  const post = parse(slug)
  // Drafts can be previewed by URL in development, but never in production
  if (post.meta.draft && process.env.NODE_ENV === 'production') return null
  return post
}

export function formatDate(date: string) {
  const d = new Date(date)
  if (isNaN(+d)) return ''
  return d.toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' })
}