import { test, expect } from '@playwright/test'

test.describe('Sign in', () => {
  test('Login with valid email', async ({ page }) => {
    await page.goto('/sign-in', { waitUntil: 'networkidle' })

    await page
      .getByRole('textbox', { name: 'Email' })
      .fill('johndoe@example.com')
    await page.getByRole('button', { name: 'Acessar painel' }).click()

    const toast = page.getByText(
      'Enviamos um link de autenticação para o seu email!'
    )
    await expect(toast).toBeVisible()
  })

  test('Login with invalid email', async ({ page }) => {
    await page.goto('/sign-in', { waitUntil: 'networkidle' })

    await page.getByRole('textbox', { name: 'Email' }).fill('teste@example.com')
    await page.getByRole('button', { name: 'Acessar painel' }).click()

    const toast = page.getByText('Credenciais inválidas!')
    await expect(toast).toBeVisible()
  })
})
