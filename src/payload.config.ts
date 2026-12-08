import { postgresAdapter } from '@payloadcms/db-postgres'
import { importExportPlugin } from '@payloadcms/plugin-import-export'
import { nestedDocsPlugin } from '@payloadcms/plugin-nested-docs'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { searchPlugin } from '@payloadcms/plugin-search'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { isAdmin } from './access/roles'
import { Branches } from './collections/Branches'
import { Brands } from './collections/Brands'
import { Categories } from './collections/Categories'
import { Enquiries } from './collections/Enquiries'
import { Industries } from './collections/Industries'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { PostCategories, Posts } from './collections/Posts'
import { Products } from './collections/Products'
import { Users } from './collections/Users'
import { graphConfigFromEnv, graphEmailAdapter } from './email/graphAdapter'
import { Footer, Header } from './globals/Navigation'
import { SiteSettings } from './globals/SiteSettings'
import { lexicalToText } from './lib/lexicalText'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const SITE_NAME = 'D&D Lanka'
/** Collections that become public pages and so carry SEO fields. */
const PUBLIC = ['pages', 'categories', 'products', 'brands', 'industries', 'branches', 'posts']

const docTitle = (doc: Record<string, unknown>): string =>
  String(doc.title ?? doc.name ?? doc.partNumber ?? '')

export default buildConfig({
  admin: {
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ` · ${SITE_NAME} admin` },
    user: Users.slug,
  },
  collections: [
    Products,
    Categories,
    Brands,
    Industries,
    Pages,
    Posts,
    PostCategories,
    Media,
    Branches,
    Enquiries,
    Users,
  ],
  db: postgresAdapter({ pool: { connectionString: process.env.DATABASE_URL || '' } }),
  editor: lexicalEditor(),
  email: graphEmailAdapter(graphConfigFromEnv()),
  globals: [SiteSettings, Header, Footer],
  // English only for now. Sinhala (si) and Tamil (ta) are added here later; fields are already marked localized.
  localization: { defaultLocale: 'en', fallback: true, locales: [{ code: 'en', label: 'English' }] },
  plugins: [
    nestedDocsPlugin({
      collections: ['categories'],
      generateLabel: (_, doc) => String(doc.title),
      generateURL: (docs) => docs.reduce((url, doc) => `${url}/${String(doc.slug)}`, '/products'),
    }),
    seoPlugin({
      collections: PUBLIC,
      generateDescription: ({ doc }) =>
        String(doc.excerpt ?? doc.intro ?? '') || lexicalToText(doc.description ?? doc.content).slice(0, 155),
      generateTitle: ({ doc }) => `${docTitle(doc)} | ${SITE_NAME}`,
      uploadsCollection: 'media',
    }),
    redirectsPlugin({
      collections: PUBLIC,
      overrides: {
        access: { create: isAdmin, delete: isAdmin, read: () => true, update: isAdmin },
        admin: { group: 'Administration' },
      },
    }),
    searchPlugin({
      beforeSync: ({ originalDoc, searchDoc }) => ({ ...searchDoc, title: docTitle(originalDoc) }),
      collections: ['products', 'categories', 'brands', 'posts'],
      defaultPriorities: { brands: 20, categories: 30, posts: 10, products: 40 },
      searchOverrides: { admin: { group: 'Administration' } },
    }),
    importExportPlugin({ collections: [{ slug: 'products' }, { slug: 'categories' }, { slug: 'brands' }] }),
  ],
  secret: process.env.PAYLOAD_SECRET || '',
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  upload: { limits: { fileSize: 12_000_000 } },
})
