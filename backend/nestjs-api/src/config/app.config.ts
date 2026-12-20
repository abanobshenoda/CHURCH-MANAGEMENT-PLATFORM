import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  port: parseInt(process.env.API_PORT ?? '3001', 10),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  apiPrefix: 'api/v1',
  globalPrefix: 'api',
  corsOrigin: [
    'http://localhost:3000',
    'http://localhost:3002',
    'http://localhost:3003',
    'http://localhost:3004',
  ],
  corsCredentials: true,
  auth: {
    maxFailedAttempts: 5,
    lockoutDurationMinutes: 15,
  },
}));
