import { test, expect } from '@playwright/test'

test.describe('Store profile', () => {
  test('Store profile successfully', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })

    await page.getByRole('button', { name: 'Pizza Shop' }).click()
    await page.getByRole('button', { name: 'Perfil da loja' }).click()

    await page.getByRole('textbox', { name: 'Nome' }).fill('Pizza do Tiago')
    await page
      .getByRole('textbox', { name: 'Descrição' })
      .fill('Descrição qualquer')

    await page.getByRole('button', { name: 'Salvar' }).click()

    const modal = page.getByText('Perfil atualizado com sucesso!')
    await expect(modal).toBeVisible()
  })
})
