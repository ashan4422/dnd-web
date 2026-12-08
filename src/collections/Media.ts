import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '../access/roles'

export const Media: CollectionConfig = {
  slug: 'media',
  access: { create: isStaff, delete: isStaff, read: anyone, update: isStaff },
  admin: { group: 'Content' },
  fields: [
    {
      name: 'alt',
      type: 'text',
      admin: { description: 'Describe the image for search engines and screen readers, e.g. "6205-2RS sealed ball bearing".' },
      localized: true,
      required: true,
    },
    { name: 'caption', type: 'text', localized: true },
  ],
  upload: {
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    formatOptions: { format: 'webp', options: { quality: 82 } },
    imageSizes: [
      { name: 'thumbnail', width: 400 },
      { name: 'card', width: 800 },
      { name: 'hero', width: 1600 },
      { name: 'og', crop: 'center', height: 630, width: 1200 },
    ].map((size) => ({ ...size, formatOptions: { format: 'webp' as const, options: { quality: 80 } } })),
    mimeTypes: ['image/*', 'application/pdf'],
  },
}
