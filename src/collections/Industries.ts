import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isStaff } from '../access/roles'
import { slugField } from '../fields/slug'
import { redirectOnSlugChange } from '../hooks/redirectOnSlugChange'

export const Industries: CollectionConfig = {
  slug: 'industries',
  access: { create: isStaff, delete: isAdmin, read: anyone, update: isStaff },
  admin: { group: 'Catalogue', useAsTitle: 'title' },
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    slugField('title'),
    { name: 'description', type: 'richText', localized: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
  ],
  hooks: { afterChange: [redirectOnSlugChange] },
}
