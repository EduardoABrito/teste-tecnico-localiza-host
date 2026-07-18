import { expect,test } from '@playwright/test'

/**
 * E2E — módulo de produtos (listagem + form).
 *
 * MSW é ativado pelo `webServer` (ver `playwright.config.ts`), populando 30 produtos
 * (`src/modules/products/mocks/products.mock.ts`). Bypass de auth via cookie
 * `e2e_auth_bypass=true`. POST `/products` cria um item no STORE em memória.
 */
test.describe('Products list', () => {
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

  test('lista 30 produtos via MSW', async ({ page }) => {
    await page.goto('/products')
    const list = page.getByTestId('products-list')
    await expect(list).toBeVisible()
    const cards = page.getByTestId('product-card')
    await expect(cards.first()).toBeVisible()
    await expect(cards).toHaveCount(30)
  })

  test('busca filtra produtos pelo nome', async ({ page }) => {
    await page.goto('/products')
    await expect(page.getByTestId('product-card').first()).toBeVisible()

    await page.getByLabel(/Buscar/i).fill('Notebook')

    const cards = page.getByTestId('product-card')
    // pelo menos um card permanece visível e contém "Notebook"
    await expect(cards.first()).toBeVisible()
    await expect(cards.first()).toContainText(/Notebook/i)

    // todos os cards visíveis devem conter "Notebook"
    const count = await cards.count()
    expect(count).toBeGreaterThan(0)
    for (let i = 0; i < count; i += 1) {
      await expect(cards.nth(i)).toContainText(/Notebook/i)
    }
  })
})

test.describe('Products form', () => {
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

  test('cria produto via /products/new', async ({ page }) => {
    await page.goto('/products/new')

    await expect(page.getByTestId('product-form')).toBeVisible()

    await page.getByLabel(/^Nome$/i).fill('Produto E2E')
    await page.getByLabel(/Descrição/i).fill('Descrição criada via Playwright')
    await page.getByLabel(/Preço/i).fill('199.90')
    await page.getByLabel(/Categoria/i).selectOption('electronics')
    // imageUrl pode ficar em branco — schema normaliza '' para undefined.

    await page.evaluate(() => {
      const footer = document.querySelector('footer')
      if (footer) (footer as HTMLElement).style.display = 'none'
    })
    await page.getByTestId('product-form-submit').click()

    // Após submit, o ProductForm faz router.push(`/products/${id}`)
    await expect(page).toHaveURL(/\/products\/[0-9a-f-]+$/)
    await expect(page.getByText('Produto E2E')).toBeVisible()
  })

  test('valida campos obrigatórios ao submeter vazio', async ({ page }) => {
    await page.goto('/products/new')

    await expect(page.getByTestId('product-form')).toBeVisible()

    // rolando-o para fora do viewport e clicando com `force`.
    await page.evaluate(() => {
      const footer = document.querySelector('footer')
      if (footer) (footer as HTMLElement).style.display = 'none'
    })
    await page.getByTestId('product-form-submit').click()

    // Mensagens vêm de `products.errors.*` no JSON do módulo.
    await expect(page.getByText('O nome deve ter ao menos 3 caracteres')).toBeVisible()
    await expect(page.getByText('Selecione uma categoria')).toBeVisible()

    // Não navegou
    await expect(page).toHaveURL(/\/products\/new$/)
  })
})
