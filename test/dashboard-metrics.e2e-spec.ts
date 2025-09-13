import { test, expect } from '@playwright/test'

test.describe('Dashboard metrics', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
  })

  test('Display day orders amount metrics', async ({ page }) => {
    await expect(page.getByText('20', { exact: true })).toBeVisible()
    await expect(page.getByText('-5% em relação ao dia anterior')).toBeVisible()
  })

  test('Display month canceled orders amount metrics', async ({ page }) => {
    await expect(page.getByText('15', { exact: true })).toBeVisible()
    await expect(page.getByText('10% em relação ao mês passado')).toBeVisible()
  })

  test('Display month orders amount metrics', async ({ page }) => {
    await expect(page.getByText('100')).toBeVisible()
    await expect(page.getByText('+30% em relação ao mês passado')).toBeVisible()
  })

  test('Display month revenue metrics', async ({ page }) => {
    await expect(page.getByText('R$ 200,00')).toBeVisible()
    await expect(page.getByText('+1500% em relação ao mês')).toBeVisible()
  })
})
