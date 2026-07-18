import { expect,test } from '@playwright/test'

/**
 * E2E — fluxo de Home + redirect de auth.
 *
 * Sem bypass: middleware (`src/proxy.ts`) deve mandar `/` pra `/auth/signin`.
 * Com bypass (cookie `e2e_auth_bypass=true`): `HomeScreen` renderiza.
 */
test.describe('Home', () => {
  test('redireciona pra /auth/signin sem sessão', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL(/\/auth\/signin/)
  })

  test.describe('com bypass de auth', () => {
    test.beforeEach(async ({ context }) => {
      await context.addCookies([
        {
          name: 'e2e_auth_bypass',
          value: 'true',
          domain: 'localhost',
          path: '/',
        },
      ])
    })

    test('renderiza HomeScreen na rota /', async ({ page }) => {
      await page.goto('/')
      await expect(page).toHaveURL('http://localhost:3000/')
      await expect(page.getByRole('heading', { name: /Bem-vindo ao Template Next\.js/i })).toBeVisible()
    })
  })
})
