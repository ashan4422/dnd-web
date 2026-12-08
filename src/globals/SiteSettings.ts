import type { GlobalConfig } from 'payload'

import { isAdmin } from '../access/roles'

/** Canonical company details. Every page and every schema.org block reads name, address and phone from here. */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: { read: () => true, update: isAdmin },
  admin: { group: 'Administration' },
  fields: [
    { name: 'companyName', type: 'text', defaultValue: 'D&D Lanka', required: true },
    { name: 'legalName', type: 'text', defaultValue: 'Dee & Dee Lanka (Pvt) Ltd', required: true },
    { name: 'tagline', type: 'text', localized: true },
    { name: 'foundingYear', type: 'number' },
    { name: 'mainPhone', type: 'text' },
    { name: 'whatsapp', type: 'text' },
    {
      name: 'enquiryEmail',
      type: 'email',
      admin: { description: 'Website enquiries are emailed to this Microsoft 365 mailbox.' },
    },
    {
      name: 'social',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'network',
              type: 'select',
              options: ['Facebook', 'LinkedIn', 'YouTube', 'Instagram', 'X', 'TikTok'],
              required: true,
            },
            { name: 'url', type: 'text', required: true },
          ],
        },
      ],
    },
    { name: 'defaultShareImage', type: 'upload', relationTo: 'media' },
    { name: 'googleSiteVerification', type: 'text', admin: { description: 'From Google Search Console.' } },
    { name: 'googleAnalyticsId', type: 'text' },
  ],
}
