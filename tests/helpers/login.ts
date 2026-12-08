import type { Page } from '@playwright/test'

export const serverURL = 'http://localhost:3000'

/** Logs in through the admin login page. */
export async function login(page: Page, user: { email: string; password: string }): Promise<void> {
  await page.goto(`${serverURL}/admin/login`)
  await page.fill('#field-email', user.email)
  await page.fill('#field-password', user.password)
  await page.click('button[type="submit"]')
  await page.waitForURL(`${serverURL}/admin`)
}
