import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isStaff } from '../access/roles'
import { slugField } from '../fields/slug'
import { redirectOnSlugChange } from '../hooks/redirectOnSlugChange'

export const Categories: CollectionConfig = {
  slug: 'categories',
  access: { create: isStaff, delete: isAdmin, read: anyone, update: isStaff },
  admin: { defaultColumns: ['title', 'parent', 'order'], group: 'Catalogue', useAsTitle: 'title' },
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    slugField('title'),
    {
      name: 'description',
      type: 'richText',
      admin: { description: 'Shown at the top of the category page. Unique text here helps the page rank.' },
      localized: true,
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'order', type: 'number', admin: { position: 'sidebar' }, defaultValue: 0 },
  ],
  hooks: { afterChange: [redirectOnSlugChange] },
}
