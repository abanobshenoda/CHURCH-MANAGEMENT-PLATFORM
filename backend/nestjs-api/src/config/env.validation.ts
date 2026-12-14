import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'staging', 'production', 'test']).default('development'),
  DATABASE_URL: z.string().url().startsWith('postgresql://'),
  REDIS_URL: z.string().url().startsWith('redis://'),
  NEXT_PUBLIC_API_URL: z.string().url(),
  API_PORT: z.coerce.number().int().positive().default(3001),
  JWT_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  JWT_ACCESS_EXPIRY: z.string().default('15m'),
  JWT_REFRESH_EXPIRY_LONG: z.string().default('30d'),
  JWT_REFRESH_EXPIRY_SHORT: z.string().default('1d'),
  SEED_CHURCH_CODE: z.string().min(1),
  SEED_CHURCH_NAME: z.string().min(1),
  SEED_ADMIN_EMAIL: z
    .string()
    .email({ message: 'Invalid email address' })
    .or(z.string().regex(/^[^\s@]+@[^\s@]+$/)),
  SEED_ADMIN_PASSWORD: z.string().optional(),
  POSTGRES_USER: z.string().min(1),
  POSTGRES_PASSWORD: z.string().min(1),
  POSTGRES_DB: z.string().min(1),
});

export type EnvConfig = z.infer<typeof envSchema>;

export function validateEnv(config: Record<string, unknown>): EnvConfig {
  const result = envSchema.safeParse(config);
  if (!result.success) {
    const errors = result.error.flatten().fieldErrors;
    const messages = Object.entries(errors).flatMap(([field, msgs]) =>
      msgs.map((msg) => `${field}: ${msg}`),
    );
    throw new Error(`Environment validation failed:\n${messages.join('\n')}`);
  }
  return result.data;
}
