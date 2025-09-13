import { z } from 'zod'

const envSchema = z.object({
  MODE: z.enum(['development', 'test', 'production']).default('development'),
  VITE_API_URL: z.string(),
  VITE_ENABLE_API_DELAY: z
    .string()
    .default('false')
    .transform((value) => value === 'true')
})

export const env = envSchema.parse(import.meta.env)
