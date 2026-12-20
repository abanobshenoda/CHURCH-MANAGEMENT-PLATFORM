import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TerminusModule } from '@nestjs/terminus';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { HealthController } from './health/health.controller.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import appConfig from './config/app.config.js';
import databaseConfig from './config/database.config.js';
import { validateEnv } from './config/env.validation.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
      load: [appConfig, databaseConfig],
      envFilePath: ['../../.env'],
    }),
    PrismaModule,
    UsersModule,
    AuthModule,
    TerminusModule.forRoot(),
  ],
  controllers: [AppController, HealthController],
  providers: [AppService],
})
export class AppModule {}
