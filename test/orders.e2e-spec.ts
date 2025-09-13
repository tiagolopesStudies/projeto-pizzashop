import { test, expect } from '@playwright/test'

test.describe('Orders', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/orders', { waitUntil: 'networkidle' })
  })

  test('List orders', async ({ page }) => {
    await expect(
      page.getByRole('cell', { name: 'Order-1', exact: true })
    ).toBeVisible()

    await expect(
      page.getByRole('cell', { name: 'Order-10', exact: true })
    ).toBeVisible()

    await expect(page.getByText('Página 1 de')).toBeVisible()
  })

  test('Filter by orderId', async ({ page }) => {
    await page.getByRole('textbox', { name: 'ID do pedido' }).fill('Order-20')
    await page.getByRole('button', { name: 'Filtrar resultados' }).click()

    await expect(page.getByText('Total de 1 item')).toBeVisible()
    await expect(
      page.getByRole('cell', { name: 'Order-20', exact: true })
    ).toBeVisible()
  })

  test('Filter by customer name', async ({ page }) => {
    await page
      .getByRole('textbox', { name: 'Nome do cliente' })
      .fill('Customer 16')
    await page.getByRole('button', { name: 'Filtrar resultados' }).click()

    await expect(page.getByText('Total de 1 item')).toBeVisible()
    await expect(page.getByRole('cell', { name: 'Customer 16' })).toBeVisible()
  })

  test('Filter by status', async ({ page }) => {
    await page.getByRole('combobox').click()
    await page.getByLabel('Em preparo').getByText('Em preparo').click()
    await page.getByRole('button', { name: 'Filtrar resultados' }).click()

    await expect(page.getByText('Total de 8 itens')).toBeVisible()

    const items = page.getByRole('cell', { name: 'Em preparo' })

    await expect(items).toHaveCount(8)
  })
})
