import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isStaff } from '../access/roles'
import { slugField } from '../fields/slug'
import { redirectOnSlugChange } from '../hooks/redirectOnSlugChange'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

/** One per shop. Name, address and phone here are the single source of truth for local SEO. */
export const Branches: CollectionConfig = {
  slug: 'branches',
  access: { create: isStaff, delete: isAdmin, read: anyone, update: isStaff },
  admin: { defaultColumns: ['name', 'isHeadOffice', 'whatsapp'], group: 'Company', useAsTitle: 'name' },
  fields: [
    { name: 'name', type: 'text', admin: { description: 'The town, e.g. "Kandy".' }, localized: true, required: true },
    slugField('name'),
    { name: 'isHeadOffice', type: 'checkbox', defaultValue: false },
    {
      name: 'address',
      type: 'group',
      fields: [
        { name: 'street', type: 'text', localized: true, required: true },
        { name: 'city', type: 'text', localized: true, required: true },
        { name: 'district', type: 'text' },
        { name: 'postalCode', type: 'text' },
      ],
    },
    {
      name: 'geo',
      type: 'group',
      admin: { description: 'From Google Maps: right-click the shop and copy the two numbers.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'latitude', type: 'number', max: 90, min: -90 },
            { name: 'longitude', type: 'number', max: 180, min: -180 },
          ],
        },
      ],
    },
    { name: 'phones', type: 'array', fields: [{ name: 'number', type: 'text', required: true }] },
    { name: 'whatsapp', type: 'text', admin: { description: 'A WhatsApp-enabled number, e.g. 077 340 7052.' } },
    { name: 'email', type: 'email' },
    {
      name: 'openingHours',
      type: 'array',
      fields: [
        { name: 'days', type: 'select', hasMany: true, options: DAYS, required: true },
        {
          type: 'row',
          fields: [
            { name: 'opens', type: 'text', admin: { placeholder: '08:30' }, required: true },
            { name: 'closes', type: 'text', admin: { placeholder: '17:30' }, required: true },
          ],
        },
      ],
    },
    { name: 'googleBusinessProfileUrl', type: 'text' },
    { name: 'mapEmbedUrl', type: 'text' },
    { name: 'photos', type: 'upload', hasMany: true, relationTo: 'media' },
    {
      name: 'description',
      type: 'richText',
      admin: { description: 'A few sentences specific to this branch and its area.' },
      localized: true,
    },
  ],
  hooks: { afterChange: [redirectOnSlugChange] },
}
