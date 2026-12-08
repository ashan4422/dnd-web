import type { CollectionAfterChangeHook } from 'payload'

import { urlFor } from '../lib/urls'

/**
 * Keeps old links and search rankings alive: when a published document's address
 * changes, the old address 301-redirects to the new one. Redirects that already
 * pointed at the old address are re-pointed so chains never form.
 *
 * Limitation: renaming a category redirects the category itself, not yet the
 * parts and sub-categories beneath it.
 */
export const redirectOnSlugChange: CollectionAfterChangeHook = async ({
  collection,
  doc,
  operation,
  previousDoc,
  req,
}) => {
  if (operation !== 'update' || !previousDoc) return doc
  if ('_status' in doc && doc._status !== 'published') return doc

  const { payload } = req
  // Sequential on purpose: both lookups may share the request's database transaction.
  const from = await urlFor(collection.slug, previousDoc, payload)
  const to = await urlFor(collection.slug, doc, payload)
  if (!from || !to || from === to) return doc

  const stale = await payload.find({
    collection: 'redirects',
    limit: 100,
    req,
    where: { or: [{ 'to.url': { equals: from } }, { from: { equals: to } }] },
  })
  for (const redirect of stale.docs) {
    if (redirect.from === to) {
      // The new address was once redirected away; it is live again.
      await payload.delete({ collection: 'redirects', id: redirect.id, req })
    } else {
      await payload.update({ collection: 'redirects', data: { to: { type: 'custom', url: to } }, id: redirect.id, req })
    }
  }

  const existing = await payload.find({ collection: 'redirects', limit: 1, req, where: { from: { equals: from } } })
  if (existing.docs[0]) {
    await payload.update({
      collection: 'redirects',
      data: { to: { type: 'custom', url: to } },
      id: existing.docs[0].id,
      req,
    })
  } else {
    await payload.create({ collection: 'redirects', data: { from, to: { type: 'custom', url: to } }, req })
  }
  return doc
}
