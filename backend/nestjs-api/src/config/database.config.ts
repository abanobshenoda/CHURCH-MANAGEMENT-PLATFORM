import { registerAs } from '@nestjs/config';

export default registerAs('database', () => ({
  url: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === 'true',
  poolSize: parseInt(process.env.DATABASE_POOL_SIZE ?? '20', 10),
  connectionTimeout: parseInt(process.env.DATABASE_CONNECTION_TIMEOUT ?? '30000', 10),
}));
