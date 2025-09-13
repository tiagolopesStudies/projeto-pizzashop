import { test, expect } from '@playwright/test'

test.describe('Sign up', () => {
  test('Sign up successfully', async ({ page }) => {
    await page.goto('/sign-up', { waitUntil: 'networkidle' })

    await page
      .getByRole('textbox', { name: 'Nome do estabelecimento' })
      .fill('Pizza Shop')

    await page
      .getByRole('textbox', { name: 'Nome do gerente' })
      .fill('John Doe')

    await page
      .getByRole('textbox', { name: 'Email' })
      .fill('johndoe@example.com')

    await page.getByRole('textbox', { name: 'Telefone' }).fill('11999999999')

    await page.getByRole('button', { name: 'Criar conta' }).click()

    const toast = page.getByText('Cadastro realizado com sucesso!')
    await expect(toast).toBeVisible()
  })
})
