import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isStaff } from '../access/roles'
import { slugField } from '../fields/slug'
import { redirectOnSlugChange } from '../hooks/redirectOnSlugChange'

export const Brands: CollectionConfig = {
  slug: 'brands',
  access: { create: isStaff, delete: isAdmin, read: anyone, update: isStaff },
  admin: { defaultColumns: ['name', 'authorisedDistributor'], group: 'Catalogue', useAsTitle: 'name' },
  fields: [
    { name: 'name', type: 'text', required: true },
    slugField('name'),
    { name: 'logo', type: 'upload', relationTo: 'media' },
    { name: 'description', type: 'richText', localized: true },
    { name: 'website', type: 'text' },
    {
      name: 'authorisedDistributor',
      type: 'checkbox',
      admin: { description: 'Tick only when a distributor certificate or letter is on file.' },
      defaultValue: false,
    },
  ],
  hooks: { afterChange: [redirectOnSlugChange] },
}
