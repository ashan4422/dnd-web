import type { Payload } from 'payload'

type Doc = Record<string, unknown>

const PREFIX: Record<string, string> = {
  branches: '/branches',
  brands: '/brands',
  industries: '/industries',
  posts: '/knowledge',
}

const lastBreadcrumbUrl = (category: unknown): string | undefined => {
  const crumbs = (category as { breadcrumbs?: { url?: string }[] } | null)?.breadcrumbs
  return crumbs?.[crumbs.length - 1]?.url ?? undefined
}

/** Public path of a document, following docs/SITEMAP.md. Returns undefined when it cannot be built yet. */
export const urlFor = async (collection: string, doc: Doc, payload: Payload): Promise<string | undefined> => {
  const slug = doc.slug as string | undefined
  if (!slug) return undefined

  if (collection === 'pages') return slug === 'home' ? '/' : `/${slug}`
  if (collection === 'categories') return lastBreadcrumbUrl(doc)
  if (collection === 'products') {
    let category = doc.category
    if (!category) return undefined
    if (typeof category !== 'object') {
      category = await payload.findByID({ collection: 'categories', depth: 0, id: category as number })
    }
    const base = lastBreadcrumbUrl(category)
    return base ? `${base}/${slug}` : undefined
  }
  const prefix = PREFIX[collection]
  return prefix ? `${prefix}/${slug}` : undefined
}
