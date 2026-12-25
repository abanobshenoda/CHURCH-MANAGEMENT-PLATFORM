import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Ip,
  Post,
  Res,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { AuthService } from './auth.service.js';
import { loginSchema } from './dto/login.dto.js';
import type { LoginDto } from './dto/login.dto.js';
import { LoginResponse, MeResponse, RefreshResponse } from './dto/auth.dto.js';
import { CurrentUser } from './decorators/current-user.decorator.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';

const REFRESH_COOKIE = 'refresh_token';
const REFRESH_PATH = '/api/v1/auth';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @HttpCode(200)
  async login(
    @Body(new ZodValidationPipe(loginSchema)) body: LoginDto,
    @Headers('user-agent') userAgent?: string,
    @Ip() ip?: string,
    @Res({ passthrough: true }) res?: Response,
  ): Promise<LoginResponse> {
    const result = await this.authService.login(
      body.email,
      body.password,
      userAgent,
      ip,
      body.rememberMe ?? false,
    );
    this.setRefreshCookie(res, result);
    return result;
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @HttpCode(200)
  async me(@CurrentUser('sub') userId: string): Promise<MeResponse> {
    const user = await this.authService.getMe(userId);
    return { user };
  }

  @Post('refresh')
  @HttpCode(200)
  async refresh(
    @Headers('cookie') cookieHeader?: string,
    @Headers('user-agent') userAgent?: string,
    @Ip() ip?: string,
    @Res({ passthrough: true }) res?: Response,
  ): Promise<RefreshResponse> {
    const oldToken = this.readRefreshCookie(cookieHeader);
    if (!oldToken) {
      throw new UnauthorizedException('Missing refresh token');
    }
    const result = await this.authService.refresh(oldToken, userAgent, ip);
    this.setRefreshCookie(res, result);
    return result;
  }

  @Post('logout')
  @HttpCode(204)
  async logout(
    @Headers('cookie') cookieHeader?: string,
    @Res({ passthrough: true }) res?: Response,
  ): Promise<void> {
    const token = this.readRefreshCookie(cookieHeader);
    if (token) {
      await this.authService.logout(token);
    }
    this.clearRefreshCookie(res);
  }

  private readRefreshCookie(cookieHeader?: string): string | undefined {
    if (!cookieHeader) return undefined;
    for (const part of cookieHeader.split(';')) {
      const eq = part.indexOf('=');
      if (eq === -1) continue;
      const name = part.slice(0, eq).trim();
      const value = part.slice(eq + 1).trim();
      if (name === REFRESH_COOKIE && value) return decodeURIComponent(value);
    }
    return undefined;
  }

  private setRefreshCookie(
    res: Response | undefined,
    result: { refreshToken: string; refreshExpiresIn: number },
  ): void {
    if (!res) return;
    res.cookie(REFRESH_COOKIE, result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: REFRESH_PATH,
      maxAge: result.refreshExpiresIn * 1000,
    });
  }

  private clearRefreshCookie(res: Response | undefined): void {
    if (!res) return;
    res.clearCookie(REFRESH_COOKIE, { path: REFRESH_PATH });
  }
}
