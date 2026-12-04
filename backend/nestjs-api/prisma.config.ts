import { config } from 'dotenv';
import { defineConfig, env } from '@prisma/config';

config({ path: '../../.env' });

export default defineConfig({
  schema: 'prisma/',
  migrations: {
    seed: 'bun prisma/seeds/index.ts',
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
});
