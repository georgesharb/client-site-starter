import { test, expect } from '@playwright/test'

// Run `pnpm seed` first so the sample content exists.
test.describe('Frontend', () => {
  test('redirects to the default language and shows the home page', async ({ page }) => {
    await page.goto('http://localhost:3000')
    await expect(page).toHaveURL(/\/fr$/)
    await expect(page.locator('h1').first()).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  })

  test('switches to English', async ({ page }) => {
    await page.goto('http://localhost:3000/fr', { waitUntil: 'networkidle' })
    await page.getByRole('link', { name: 'EN', exact: true }).click()
    await expect(page).toHaveURL(/\/en$/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  })

  test('opens a service page', async ({ page }) => {
    await page.goto('http://localhost:3000/en', { waitUntil: 'networkidle' })
    await page.locator('.card a').first().click()
    await expect(page).toHaveURL(/\/en\/services\//)
    await expect(page.locator('h1')).toBeVisible()
  })
})
