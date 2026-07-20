import type { Page } from '@playwright/test'
import { expect, test } from '@playwright/test'

/**
 * E2E do módulo `clients`. App roda com MSW (`NEXT_PUBLIC_API_MOCKING=enabled`,
 * ver `playwright.config.ts`) persistindo em Dexie/IndexedDB no browser.
 *
 * O bloco de endereço é o `RemoteAddressForm`. No E2E o remote entry aponta pra uma
 * porta morta (ver `playwright.config.ts`), então renderiza o fallback manual —
 * determinístico e host-owned, com inputs `data-testid=address-<campo>`.
 *
 * Dados usam sufixo único (timestamp) para não colidir entre execuções/paralelo.
 */

const unique = () => `E2E ${Date.now()}-${Math.floor(Math.random() * 1e4)}`

const save = (page: Page) => page.getByRole('button', { name: 'Salvar' }).click()

const fillForm = async (page: Page, data: { name: string; email: string; phone: string }) => {
  await page.getByPlaceholder('Nome completo').fill(data.name)
  await page.getByPlaceholder('nome@exemplo.com').fill(data.email)
  await page.getByPlaceholder('(31) 98888-1234').fill(data.phone)

  // Endereço — fallback manual (remote offline no E2E), inputs por data-testid.
  await page.getByTestId('address-zipCode').fill('30140-071')
  await page.getByTestId('address-street').fill('Av. do Contorno')
  await page.getByTestId('address-number').fill('1000')
  await page.getByTestId('address-neighborhood').fill('Funcionários')
  await page.getByTestId('address-city').fill('Belo Horizonte')
  await page.getByTestId('address-state').fill('MG')
}

test.describe('clients', () => {
  test('renderiza a lista de clientes', async ({ page }) => {
    await page.goto('/clients')
    await expect(page.getByRole('heading', { name: 'Clientes' })).toBeVisible()
    await expect(page.getByTestId('new-client-button')).toBeVisible()
    await expect(page.getByTestId('clients-search')).toBeVisible()
  })

  test('cria, edita e exclui um cliente (CRUD completo)', async ({ page }) => {
    const name = unique()
    const editedName = `${name} EDIT`

    // CREATE
    await page.goto('/clients')
    await page.getByTestId('new-client-button').click()
    await expect(page).toHaveURL(/\/clients\/new$/)
    await expect(page.getByTestId('client-form')).toBeVisible()

    await fillForm(page, { name, email: 'e2e@example.com', phone: '31988881234' })
    await save(page)

    await expect(page).toHaveURL(/\/clients(\?.*)?$/)

    // Aparece na lista (busca pelo nome único)
    await page.getByTestId('clients-search').fill(name)
    const card = page.getByTestId('clients-card').filter({ hasText: name })
    await expect(card).toBeVisible()

    // EDIT
    await card.getByTestId('client-edit-button').click()
    await expect(page).toHaveURL(/\/clients\/.+\/edit$/)
    const nameInput = page.getByPlaceholder('Nome completo')
    await expect(nameInput).toHaveValue(name)
    await nameInput.fill(editedName)
    await save(page)

    await expect(page).toHaveURL(/\/clients(\?.*)?$/)
    await page.getByTestId('clients-search').fill(editedName)
    const editedCard = page.getByTestId('clients-card').filter({ hasText: editedName })
    await expect(editedCard).toBeVisible()

    // DELETE
    await editedCard.getByTestId('client-delete-button').click()
    await expect(page.getByTestId('confirm-delete-dialog')).toBeVisible()
    await page.getByTestId('confirm-delete-button').click()

    await expect(page.getByTestId('clients-card').filter({ hasText: editedName })).toHaveCount(0)
  })

  test('valida campos obrigatórios no formulário de criação', async ({ page }) => {
    await page.goto('/clients/new')
    await expect(page.getByTestId('client-form')).toBeVisible()
    await save(page)

    // Continua na página de criação (submit bloqueado pela validação)
    await expect(page).toHaveURL(/\/clients\/new$/)
    await expect(page.getByText('Informe o e-mail')).toBeVisible()
  })
})
