import type { CollectionConfig } from 'payload'

import { anyone, isAdmin, isStaff, publishedOrStaff } from '../access/roles'
import { slugField } from '../fields/slug'
import { redirectOnSlugChange } from '../hooks/redirectOnSlugChange'

export const PostCategories: CollectionConfig = {
  slug: 'post-categories',
  access: { create: isStaff, delete: isAdmin, read: anyone, update: isStaff },
  admin: { group: 'Content', useAsTitle: 'title' },
  fields: [{ name: 'title', type: 'text', localized: true, required: true }, slugField('title')],
  labels: { plural: 'Knowledge categories', singular: 'Knowledge category' },
}

/** The Knowledge section: guides and news written for search. */
export const Posts: CollectionConfig = {
  slug: 'posts',
  access: { create: isStaff, delete: isAdmin, read: publishedOrStaff, update: isStaff },
  admin: { defaultColumns: ['title', 'publishedAt', '_status'], group: 'Content', useAsTitle: 'title' },
  fields: [
    { name: 'title', type: 'text', localized: true, required: true },
    slugField('title'),
    { name: 'excerpt', type: 'textarea', localized: true },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    { name: 'content', type: 'richText', localized: true },
    {
      name: 'faq',
      type: 'array',
      admin: { description: 'Questions and answers shown on the page and offered to Google as FAQs.' },
      fields: [
        { name: 'question', type: 'text', localized: true, required: true },
        { name: 'answer', type: 'textarea', localized: true, required: true },
      ],
    },
    { name: 'categories', type: 'relationship', hasMany: true, relationTo: 'post-categories' },
    { name: 'relatedProducts', type: 'relationship', hasMany: true, relationTo: 'products' },
    { name: 'author', type: 'relationship', admin: { position: 'sidebar' }, relationTo: 'users' },
    {
      name: 'publishedAt',
      type: 'date',
      admin: { position: 'sidebar' },
      hooks: {
        beforeChange: [({ siblingData, value }) => (siblingData._status === 'published' && !value ? new Date() : value)],
      },
    },
  ],
  hooks: { afterChange: [redirectOnSlugChange] },
  labels: { plural: 'Knowledge articles', singular: 'Knowledge article' },
  versions: { drafts: true, maxPerDoc: 20 },
}
