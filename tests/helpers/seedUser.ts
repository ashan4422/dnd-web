import { getPayload } from 'payload'

import config from '../../src/payload.config.js'

export const adminUser = { name: 'E2E Admin', email: 'e2e-admin@example.com', password: 'e2e-admin-password', role: 'admin' as const }
export const editorUser = { name: 'E2E Editor', email: 'e2e-editor@example.com', password: 'e2e-editor-password', role: 'editor' as const }

const emails = [adminUser.email, editorUser.email]

export async function cleanupTestUsers(): Promise<void> {
  const payload = await getPayload({ config })
  await payload.delete({ collection: 'users', where: { email: { in: emails } } })
  await payload.delete({ collection: 'brands', where: { name: { like: 'E2E Brand' } } })
  await payload.delete({ collection: 'enquiries', where: { name: { equals: 'E2E Visitor' } } })
}

/** Seeds one admin and one editor for the admin-panel tests. */
export async function seedTestUsers(): Promise<void> {
  const payload = await getPayload({ config })
  await cleanupTestUsers()
  await payload.create({ collection: 'users', data: adminUser })
  await payload.create({ collection: 'users', data: editorUser })
}
