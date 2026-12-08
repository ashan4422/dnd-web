import type { Payload } from 'payload'

import fs from 'fs/promises'
import os from 'os'
import path from 'path'
import { getPayload } from 'payload'
import sharp from 'sharp'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

import type { User } from '@/payload-types'

import config from '@/payload.config'

let payload: Payload
let admin: User
let editor: User
let imagePath: string

const wipe = async () => {
  for (const collection of [
    'enquiries',
    'redirects',
    'search',
    'products',
    'posts',
    'pages',
    'categories',
    'brands',
    'branches',
    'media',
    'users',
  ] as const) {
    await payload.delete({ collection, where: { id: { exists: true } } })
  }
}

beforeAll(async () => {
  payload = await getPayload({ config: await config })
  await wipe()
  imagePath = path.join(await fs.mkdtemp(path.join(os.tmpdir(), 'dnd-')), 'bearing.png')
  await sharp({ create: { background: '#0b2a4a', channels: 3, height: 8, width: 8 } }).png().toFile(imagePath)

  admin = await payload.create({
    collection: 'users',
    // Asks for editor on purpose: the first account must be promoted to admin.
    data: { name: 'First', email: 'first@example.com', password: 'a-long-test-password', role: 'editor' },
  })
  editor = await payload.create({
    collection: 'users',
    // No role given: the default must be editor.
    data: { name: 'Editor', email: 'editor@example.com', password: 'a-long-test-password' } as never,
  })
})

afterAll(async () => {
  await wipe()
  await payload.db.destroy?.()
})

describe('roles', () => {
  it('makes the first account an admin and later accounts editors', () => {
    expect(admin.role).toBe('admin')
    expect(editor.role).toBe('editor')
  })

  it('stops an editor from creating users, reading other users or changing settings', async () => {
    await expect(
      payload.create({
        collection: 'users',
        data: { name: 'X', email: 'x@example.com', password: 'a-long-test-password', role: 'editor' },
        overrideAccess: false,
        user: editor,
      }),
    ).rejects.toThrow(/not allowed/i)

    const visible = await payload.find({ collection: 'users', overrideAccess: false, user: editor })
    expect(visible.docs.map((u) => u.email)).toEqual(['editor@example.com'])

    await expect(
      payload.updateGlobal({ slug: 'site-settings', data: { mainPhone: '1' }, overrideAccess: false, user: editor }),
    ).rejects.toThrow(/not allowed/i)
  })

  it('stops an editor from promoting themselves', async () => {
    const updated = await payload.update({
      collection: 'users',
      data: { role: 'admin' },
      id: editor.id,
      overrideAccess: false,
      user: editor,
    })
    expect(updated.role).toBe('editor')
  })

  it('lets an editor manage content but not redirects', async () => {
    const brand = await payload.create({
      collection: 'brands',
      data: { name: 'Editor Brand' },
      overrideAccess: false,
      user: editor,
    })
    expect(brand.slug).toBe('editor-brand')
    await expect(
      payload.create({
        collection: 'redirects',
        data: { from: '/a', to: { type: 'custom', url: '/b' } },
        overrideAccess: false,
        user: editor,
      }),
    ).rejects.toThrow(/not allowed/i)
  })
})

describe('catalogue', () => {
  let leafId: number
  let brandId: number
  let productId: number

  it('builds nested category URLs', async () => {
    const bearings = await payload.create({ collection: 'categories', data: { title: 'Bearings' } })
    const leaf = await payload.create({
      collection: 'categories',
      data: { parent: bearings.id, title: 'Deep Groove Ball Bearings' },
    })
    leafId = leaf.id
    expect(leaf.slug).toBe('deep-groove-ball-bearings')
    expect(leaf.breadcrumbs?.map((b) => b.url)).toEqual([
      '/products/bearings',
      '/products/bearings/deep-groove-ball-bearings',
    ])
  })

  it('generates the slug and title, and holds a bare part back from Google', async () => {
    const product = await payload.create({
      collection: 'products',
      data: { _status: 'published', category: leafId, partNumber: '6205-2RS', productType: 'bearing' } as never,
    })
    productId = product.id
    expect(product.slug).toBe('6205-2rs')
    expect(product.title).toBe('6205-2RS')
    expect(product.quality?.indexable).toBe(false)
    expect(product.quality?.missing).toEqual([
      'at least one brand',
      'description of 40+ words or 3+ specifications',
      'at least one image',
      'dimensions',
    ])
  })

  it('marks the part ready once the data is complete', async () => {
    brandId = (await payload.create({ collection: 'brands', data: { name: 'SKF' } })).id
    const image = await payload.create({
      collection: 'media',
      data: { alt: '6205-2RS sealed ball bearing' },
      filePath: imagePath,
    })
    const product = await payload.update({
      collection: 'products',
      data: {
        brands: [{ brand: brandId, brandPartNumber: '6205-2RSH' }],
        dimensions: { innerDiameter: 25, outerDiameter: 52, width: 15 },
        images: [image.id],
        specs: [
          { label: 'Closure', value: '2RS' },
          { label: 'Dynamic load rating', unit: 'kN', value: '14.8' },
          { label: 'Limiting speed', unit: 'r/min', value: '8500' },
        ],
      },
      id: productId,
    })
    expect(product.quality).toMatchObject({ indexable: true, missing: [], score: 100 })
  })

  it('rejects a duplicate part number', async () => {
    await expect(
      payload.create({
        collection: 'products',
        data: { category: leafId, partNumber: '6205-2RS', productType: 'bearing' } as never,
      }),
    ).rejects.toThrow()
  })

  it('hides drafts from the public and shows published parts', async () => {
    await payload.create({
      collection: 'products',
      data: { _status: 'draft', category: leafId, partNumber: '6206-2RS', productType: 'bearing' } as never,
    })
    const seen = await payload.find({ collection: 'products', overrideAccess: false })
    expect(seen.docs.map((p) => p.partNumber)).toEqual(['6205-2RS'])
  })

  it('adds published parts to the search index', async () => {
    const results = await payload.find({ collection: 'search', where: { title: { like: '6205' } } })
    expect(results.docs).toHaveLength(1)
    expect(results.docs[0].doc).toMatchObject({ relationTo: 'products' })
  })

  it('redirects the old address when a part number slug changes, without chains', async () => {
    await payload.update({ collection: 'products', data: { slug: '6205-2rs-sealed' }, id: productId })
    await payload.update({ collection: 'products', data: { slug: '6205-2rs-c3' }, id: productId })
    const base = '/products/bearings/deep-groove-ball-bearings'
    const redirects = await payload.find({ collection: 'redirects', sort: 'from' })
    expect(redirects.docs.map((r) => [r.from, r.to?.url])).toEqual([
      [`${base}/6205-2rs`, `${base}/6205-2rs-c3`],
      [`${base}/6205-2rs-sealed`, `${base}/6205-2rs-c3`],
    ])

    // Going back to the original address removes the redirect that would now loop.
    await payload.update({ collection: 'products', data: { slug: '6205-2rs' }, id: productId })
    const after = await payload.find({ collection: 'redirects', sort: 'from' })
    expect(after.docs.map((r) => [r.from, r.to?.url])).toEqual([
      [`${base}/6205-2rs-c3`, `${base}/6205-2rs`],
      [`${base}/6205-2rs-sealed`, `${base}/6205-2rs`],
    ])
  })
})

describe('enquiries', () => {
  const enquiry = { name: 'Nimal Perera', partNumber: '6205-2RS', phone: '077 555 0142' }

  it('requires consent', async () => {
    await expect(
      payload.create({
        collection: 'enquiries',
        data: { ...enquiry, consent: false } as never,
        overrideAccess: false,
      }),
    ).rejects.toThrow(/consent|invalid/i)
  })

  it('saves a public enquiry as new, whatever status the visitor sends', async () => {
    const saved = await payload.create({
      collection: 'enquiries',
      data: { ...enquiry, consent: true, emailSent: true, status: 'closed' },
      overrideAccess: false,
    })
    expect(saved).toMatchObject({ consent: true, emailSent: false, name: 'Nimal Perera', status: 'new' })
  })

  it('rejects a submission that fills the honeypot', async () => {
    await expect(
      payload.create({
        collection: 'enquiries',
        data: { ...enquiry, consent: true, website: 'http://spam.example' } as never,
        overrideAccess: false,
      }),
    ).rejects.toThrow(/rejected/i)
  })

  it('keeps enquiries private from the public and visible to staff', async () => {
    await expect(payload.find({ collection: 'enquiries', overrideAccess: false })).rejects.toThrow(/not allowed/i)
    const staffView = await payload.find({ collection: 'enquiries', overrideAccess: false, user: editor })
    expect(staffView.totalDocs).toBe(1)
  })

  it('lets only an admin delete an enquiry', async () => {
    const { docs } = await payload.find({ collection: 'enquiries' })
    await expect(
      payload.delete({ collection: 'enquiries', id: docs[0].id, overrideAccess: false, user: editor }),
    ).rejects.toThrow(/not allowed/i)
    await payload.delete({ collection: 'enquiries', id: docs[0].id, overrideAccess: false, user: admin })
    expect((await payload.count({ collection: 'enquiries' })).totalDocs).toBe(0)
  })
})
