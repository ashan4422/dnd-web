import type { Field } from 'payload'

import { slugify } from '../lib/slug'

/** Unique slug, filled from `source` when left empty and always normalised. */
export const slugField = (source: string): Field => ({
  name: 'slug',
  type: 'text',
  admin: {
    description: 'The last part of the web address. Leave empty to generate it automatically.',
    position: 'sidebar',
  },
  hooks: {
    beforeValidate: [
      ({ data, value }) => {
        const from = (typeof value === 'string' && value.trim()) || (data?.[source] as string | undefined)
        return from ? slugify(from) : value
      },
    ],
  },
  index: true,
  // Not `required`: the admin form would then refuse an empty slug before the hook above can fill it.
  unique: true,
  validate: (value: unknown, { data }: { data: Record<string, unknown> }) =>
    Boolean(value || data?.[source]) || 'A web address is needed.',
})
