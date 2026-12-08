import type { Field, GlobalConfig } from 'payload'

import { isStaff } from '../access/roles'

const links: Field = {
  name: 'links',
  type: 'array',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', localized: true, required: true },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}

export const Header: GlobalConfig = {
  slug: 'header',
  access: { read: () => true, update: isStaff },
  admin: { group: 'Administration' },
  fields: [links, { name: 'ctaLabel', type: 'text', defaultValue: 'Request a quote', localized: true }],
}

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: { read: () => true, update: isStaff },
  admin: { group: 'Administration' },
  fields: [
    {
      name: 'columns',
      type: 'array',
      fields: [{ name: 'heading', type: 'text', localized: true, required: true }, links],
      maxRows: 4,
    },
    { name: 'legalText', type: 'text', localized: true },
  ],
}
