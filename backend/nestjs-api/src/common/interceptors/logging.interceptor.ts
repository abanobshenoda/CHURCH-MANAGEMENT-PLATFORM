import {
  Injectable,
  Logger,
  type CallHandler,
  type ExecutionContext,
  type NestInterceptor,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { finalize, type Observable } from 'rxjs';
import { getRequestId } from '../request-id.js';

@Injectable()
export class LoggingInterceptor implements NestInterceptor<unknown, unknown> {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler<unknown>): Observable<unknown> {
    const http = context.switchToHttp();
    const request = http.getRequest<Request>();
    const response = http.getResponse<Response>();
    const requestId = getRequestId(request);
    const startedAt = Date.now();

    response.setHeader('X-Request-ID', requestId);

    return next.handle().pipe(
      finalize(() => {
        this.logger.log(
          `${request.method} ${request.path} ${response.statusCode} ${Date.now() - startedAt}ms requestId=${requestId}`,
        );
      }),
    );
  }
}
