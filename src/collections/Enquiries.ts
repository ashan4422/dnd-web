import type { CollectionConfig } from 'payload'

import { APIError } from 'payload'

import { anyone, isAdmin, isStaff } from '../access/roles'
import { createRateLimiter } from '../lib/rateLimit'

const allow = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 })

const escapeHtml = (value: unknown): string =>
  String(value ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

/**
 * Customer enquiries. Anyone may create one from the website; only staff can read them.
 * Each is saved here first, then emailed to the sales mailbox (docs/CONTENT_MODEL.md).
 */
export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  access: { create: anyone, delete: isAdmin, read: isStaff, update: isStaff },
  admin: {
    defaultColumns: ['name', 'phone', 'partNumber', 'branch', 'status', 'createdAt'],
    group: 'Company',
    useAsTitle: 'name',
  },
  fields: [
    { name: 'name', type: 'text', maxLength: 120, required: true },
    { name: 'phone', type: 'text', maxLength: 40, required: true },
    { name: 'email', type: 'email' },
    { name: 'company', type: 'text', maxLength: 160 },
    { name: 'partNumber', type: 'text', maxLength: 120 },
    { name: 'message', type: 'textarea', maxLength: 4000 },
    { name: 'product', type: 'relationship', relationTo: 'products' },
    { name: 'branch', type: 'relationship', relationTo: 'branches' },
    { name: 'sourceUrl', type: 'text', maxLength: 500 },
    {
      name: 'consent',
      type: 'checkbox',
      label: 'Agreed that D&D Lanka may use these details to answer the enquiry',
      required: true,
      validate: (value: unknown) => value === true || 'Please agree to the privacy notice so we can reply.',
    },
    {
      name: 'status',
      type: 'select',
      admin: { position: 'sidebar' },
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'In progress', value: 'in-progress' },
        { label: 'Closed', value: 'closed' },
      ],
      required: true,
    },
    { name: 'emailSent', type: 'checkbox', admin: { position: 'sidebar', readOnly: true }, defaultValue: false },
  ],
  hooks: {
    afterChange: [
      async ({ context, doc, operation, req }) => {
        if (operation !== 'create' || context.skipEnquiryEmail) return doc
        const { payload } = req
        try {
          const settings = await payload.findGlobal({ slug: 'site-settings', req })
          const to = settings.enquiryEmail || process.env.ENQUIRY_TO
          if (!to) {
            payload.logger.warn('Enquiry saved but not emailed: no enquiry email is set in Site settings.')
            return doc
          }
          const rows = (
            [
              ['Name', doc.name],
              ['Phone', doc.phone],
              ['Email', doc.email],
              ['Company', doc.company],
              ['Part number', doc.partNumber],
              ['Message', doc.message],
              ['Page', doc.sourceUrl],
            ] as const
          ).filter(([, value]) => value)
          const result = (await payload.sendEmail({
            html: `<table>${rows
              .map(([k, v]) => `<tr><th align="left">${k}</th><td>${escapeHtml(v)}</td></tr>`)
              .join('')}</table>`,
            replyTo: doc.email || undefined,
            subject: `Website enquiry${doc.partNumber ? `: ${doc.partNumber}` : ''} from ${doc.name}`,
            to,
          })) as { skipped?: boolean } | undefined
          if (!result?.skipped) {
            await payload.update({
              collection: 'enquiries',
              context: { skipEnquiryEmail: true },
              data: { emailSent: true },
              id: doc.id,
              req,
            })
          }
        } catch (error) {
          // The enquiry is already saved; staff still see it in the admin panel.
          payload.logger.error({ err: error }, 'Enquiry saved but the notification email failed')
        }
        return doc
      },
    ],
    beforeOperation: [
      ({ args, operation, req }) => {
        if (operation !== 'create' || req.user) return args
        // Honeypot: real visitors never see or fill the "website" input.
        if ((args.data as { website?: string } | undefined)?.website) {
          throw new APIError('Enquiry rejected.', 400)
        }
        const ip = req.headers?.get('x-forwarded-for')?.split(',')[0]?.trim()
        if (ip && !allow(ip)) throw new APIError('Too many enquiries. Please try again in a few minutes.', 429)
        return args
      },
    ],
    beforeValidate: [
      // Visitors cannot set workflow fields.
      ({ data, operation, req }) =>
        operation === 'create' && !req.user ? { ...data, emailSent: false, status: 'new' } : data,
    ],
  },
}
