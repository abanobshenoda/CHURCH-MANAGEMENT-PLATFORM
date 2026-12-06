import { randomUUID } from 'node:crypto';
import type { Request } from 'express';

const requestIdPattern = /^[A-Za-z0-9._:-]{1,128}$/;

export function getRequestId(request: Request): string {
  const requestId = request.headers['x-request-id'];
  if (typeof requestId === 'string' && requestIdPattern.test(requestId)) {
    return requestId;
  }

  const generatedRequestId = randomUUID();
  request.headers['x-request-id'] = generatedRequestId;
  return generatedRequestId;
}
