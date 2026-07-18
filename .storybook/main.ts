import type { StorybookConfig } from '@storybook/nextjs-vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-onboarding',
    '@storybook/addon-mcp',
  ],
  framework: '@storybook/nextjs-vite',
  staticDirs: ['../public'],
  async viteFinal(config) {
    config.resolve = config.resolve ?? {}
    const existingAlias = config.resolve.alias
    const aliasObject: Record<string, string> = {}
    if (existingAlias) {
      if (Array.isArray(existingAlias)) {
        for (const entry of existingAlias) {
          if (typeof entry.find === 'string') aliasObject[entry.find] = entry.replacement
        }
      } else {
        Object.assign(aliasObject, existingAlias as Record<string, string>)
      }
    }
    config.resolve.alias = aliasObject
    return config
  },
}
export default config
