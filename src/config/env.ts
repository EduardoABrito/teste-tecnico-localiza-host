import { z } from 'zod'

import packageJson from '../../package.json'

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),

  NEXT_PUBLIC_BASE_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_API_BASE_URL: z.string().url().default('http://localhost:3000/api'),
  NEXT_PUBLIC_API_MOCKING: z.enum(['enabled', 'disabled']).default('disabled'),

  NEXT_PUBLIC_REMOTE_ENTRY: z
    .string()
    .url()
    .default('http://localhost:3001/_next/static/chunks/remoteEntry.js'),

  FEATURE_FLAGS_PROVIDER: z.enum(['config', 'growthbook']).default('config'),

  TESTING: z.enum(['true', 'false']).optional(),
})

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
  console.error('Invalid environment variables:', parsed.error.flatten().fieldErrors)
  throw new Error('Invalid environment variables. See logs above.')
}

export const env = {
  ...parsed.data,
  VERSION: packageJson.version,
} as const

export type Env = typeof env
