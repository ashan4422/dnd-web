import type { CollectionConfig } from 'payload'

import { isAdmin, isStaff, publishedOrStaff } from '../access/roles'
import { slugField } from '../fields/slug'
import { redirectOnSlugChange } from '../hooks/redirectOnSlugChange'
import { assessProductQuality } from '../lib/productQuality'

export const PRODUCT_TYPES = [
  { label: 'Bearing', value: 'bearing' },
  { label: 'Oil seal', value: 'oil-seal' },
  { label: 'Hydraulic seal', value: 'hydraulic-seal' },
  { label: 'Mechanical seal', value: 'mechanical-seal' },
  { label: 'Valve seal', value: 'valve-seal' },
  { label: 'O-ring', value: 'o-ring' },
  { label: 'Brake pad', value: 'brake-pad' },
  { label: 'Belt', value: 'belt' },
  { label: 'Grease', value: 'grease' },
  { label: 'Other', value: 'other' },
]

const mm = (name: string, label: string) =>
  ({ name, type: 'number', admin: { step: 0.001, width: '33%' }, index: true, label, min: 0 }) as const

/** One document per part designation, e.g. "6205-2RS"; the brands stocked are listed inside it. */
export const Products: CollectionConfig = {
  slug: 'products',
  access: { create: isStaff, delete: isAdmin, read: publishedOrStaff, update: isStaff },
  admin: {
    defaultColumns: ['partNumber', 'title', 'category', 'quality.indexable', '_status'],
    group: 'Catalogue',
    listSearchableFields: ['partNumber', 'title', 'crossReferences.partNumber'],
    useAsTitle: 'partNumber',
  },
  fields: [
    {
      name: 'partNumber',
      type: 'text',
      admin: { description: 'The designation customers search for, e.g. 6205-2RS or TC 35x52x7.' },
      index: true,
      required: true,
      unique: true,
    },
    slugField('partNumber'),
    {
      name: 'title',
      type: 'text',
      admin: { description: 'e.g. "6205-2RS deep groove ball bearing". Leave empty to use the part number.' },
      hooks: { beforeValidate: [({ data, value }) => value || data?.partNumber] },
      localized: true,
    },
    { name: 'category', type: 'relationship', index: true, relationTo: 'categories', required: true },
    { name: 'productType', type: 'select', defaultValue: 'bearing', index: true, options: PRODUCT_TYPES, required: true },
    {
      name: 'dimensions',
      type: 'group',
      admin: { description: 'In millimetres. Used by the size search.' },
      fields: [
        {
          type: 'row',
          fields: [
            mm('innerDiameter', 'Inner diameter d (mm)'),
            mm('outerDiameter', 'Outer diameter D (mm)'),
            mm('width', 'Width B (mm)'),
          ],
        },
      ],
    },
    {
      name: 'specs',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', localized: true, required: true },
            { name: 'value', type: 'text', required: true },
            { name: 'unit', type: 'text' },
          ],
        },
      ],
      labels: { plural: 'Specifications', singular: 'Specification' },
    },
    {
      name: 'brands',
      type: 'array',
      admin: { description: 'The brands we stock for this part.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'brand', type: 'relationship', relationTo: 'brands', required: true },
            { name: 'brandPartNumber', type: 'text', admin: { description: "The brand's own number, if different." } },
          ],
        },
        { name: 'notes', type: 'text', localized: true },
      ],
    },
    {
      name: 'crossReferences',
      type: 'array',
      admin: { description: 'Equivalent or OEM numbers customers may search for.' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'manufacturer', type: 'text', required: true },
            { name: 'partNumber', type: 'text', index: true, required: true },
          ],
        },
      ],
    },
    { name: 'applications', type: 'relationship', hasMany: true, relationTo: 'industries' },
    { name: 'description', type: 'richText', localized: true },
    { name: 'images', type: 'upload', hasMany: true, relationTo: 'media' },
    { name: 'datasheet', type: 'upload', relationTo: 'media' },
    { name: 'related', type: 'relationship', hasMany: true, relationTo: 'products' },
    {
      name: 'quality',
      type: 'group',
      admin: {
        description: 'Worked out automatically. A part is shown to Google only when nothing is missing.',
        position: 'sidebar',
        readOnly: true,
      },
      fields: [
        { name: 'indexable', type: 'checkbox', defaultValue: false, index: true, label: 'Ready for Google' },
        { name: 'score', type: 'number', defaultValue: 0, label: 'Completeness (%)' },
        { name: 'missing', type: 'text', hasMany: true, label: 'Still missing' },
      ],
    },
  ],
  hooks: {
    afterChange: [redirectOnSlugChange],
    beforeChange: [
      ({ data, originalDoc }) => ({ ...data, quality: assessProductQuality({ ...originalDoc, ...data }) }),
    ],
  },
  versions: { drafts: true, maxPerDoc: 10 },
}
