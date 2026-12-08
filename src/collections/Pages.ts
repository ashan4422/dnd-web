import type { CollectionConfig } from 'payload'

import { isAdmin, isStaff, publishedOrStaff } from '../access/roles'
import { slugField } from '../fields/slug'
import { redirectOnSlugChange } from '../hooks/redirectOnSlugChange'

export const Pages: CollectionConfig = {
  slug: 'pages',
  access: { create: isStaff, delete: isAdmin, read: publishedOrStaff, update: isStaff },
  admin: { defaultColumns: ['title', 'slug', '_status', 'updatedAt'], group: 'Content', useAsTitle: 'title' },
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    slugField('title'),
    { name: 'intro', type: 'textarea', localized: true },
    { name: 'content', type: 'richText', localized: true },
  ],
  hooks: { afterChange: [redirectOnSlugChange] },
  versions: { drafts: true, maxPerDoc: 20 },
}
