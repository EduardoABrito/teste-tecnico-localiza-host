import { defineConfig, devices } from '@playwright/test'

/**
 * Playwright config para E2E.
 *
 * Specs E2E vivem co-localizadas em cada módulo como `{nome}.e2e.ts` (ex.:
 * `src/modules/products/products.e2e.ts`). `testDir` aponta para `src/` e
 * `testMatch` filtra por extensão `.e2e.ts`.
 *
 * App roda sem auth — nenhum bypass é necessário nos specs.
 *
 * MSW: o `webServer` sobe `pnpm dev` com `NEXT_PUBLIC_API_MOCKING=enabled`,
 * portanto os handlers em `src/modules/{m}/mocks/` ficam ativos durante os specs.
 */
export default defineConfig({
  testDir: './src',
  testMatch: '**/*.e2e.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? 'github' : 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: 'pnpm dev',
    url: 'http://localhost:3000/api/health',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      NEXT_PUBLIC_API_MOCKING: 'enabled',
      // Aponta o remote entry para uma porta morta: o `RemoteAddressForm` cai no
      // fallback manual (host-owned, determinístico) em vez de depender do Remote
      // (:3001) e da rede do ViaCEP. Assim o E2E do Host não fica flaky por causa
      // de um repo externo — e ainda exercita o caminho de degradação graciosa.
      NEXT_PUBLIC_REMOTE_ENTRY: 'http://localhost:9/remoteEntry.js',
    },
  },
})
