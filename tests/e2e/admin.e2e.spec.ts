import { expect, test } from '@playwright/test'

import { login, serverURL } from '../helpers/login'
import { adminUser, cleanupTestUsers, editorUser, seedTestUsers } from '../helpers/seedUser'

test.describe('Admin panel', () => {
  test.beforeAll(seedTestUsers)
  test.afterAll(cleanupTestUsers)

  test('an admin sees the catalogue and the user list', async ({ page }) => {
    await login(page, adminUser)
    await page.goto(`${serverURL}/admin/collections/products`)
    await expect(page.locator('h1', { hasText: 'Products' }).first()).toBeVisible()
    await page.goto(`${serverURL}/admin/collections/users`)
    await expect(page.getByText(editorUser.email)).toBeVisible()
  })

  test('a slug left empty is generated on save', async ({ page }) => {
    await login(page, adminUser)
    await page.goto(`${serverURL}/admin/collections/brands/create`)
    await page.fill('input[name="name"]', 'E2E Brand & Co')
    await page.click('#action-save')
    await expect(page).toHaveURL(/\/admin\/collections\/brands\/\d+/)
    await expect(page.locator('input[name="slug"]')).toHaveValue('e2e-brand-and-co')
  })

  test('an editor can open products but sees only their own account', async ({ page }) => {
    await login(page, editorUser)
    await page.goto(`${serverURL}/admin/collections/products/create`)
    await expect(page.locator('input[name="partNumber"]')).toBeVisible()
    await page.goto(`${serverURL}/admin/collections/users`)
    await expect(page.getByText(editorUser.email)).toBeVisible()
    await expect(page.getByText(adminUser.email)).toHaveCount(0)
  })
})

test.describe('Public site and API', () => {
  test('the placeholder home page is not indexable', async ({ page }) => {
    await page.goto(serverURL)
    await expect(page.locator('h1')).toHaveText('D&D Lanka')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  })

  test('a visitor can send an enquiry but cannot read enquiries', async ({ request }) => {
    const created = await request.post(`${serverURL}/api/enquiries`, {
      data: { name: 'E2E Visitor', consent: true, partNumber: '6205-2RS', phone: '077 555 0142' },
    })
    expect(created.status()).toBe(201)
    const { doc } = await created.json()
    expect(doc.status).toBe('new')

    const noConsent = await request.post(`${serverURL}/api/enquiries`, {
      data: { name: 'E2E Visitor', consent: false, phone: '077 555 0142' },
    })
    expect(noConsent.status()).toBe(400)

    expect((await request.get(`${serverURL}/api/enquiries`)).status()).toBe(403)
  })
})
