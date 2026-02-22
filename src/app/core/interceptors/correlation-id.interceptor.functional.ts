import { HttpInterceptorFn } from '@angular/common/http';

// Simple UUID generator
function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export const correlationIdInterceptor: HttpInterceptorFn = (req, next) => {
  // Generate a unique correlation ID for each request
  const correlationId = generateUUID();

  // Clone the request and add the correlation ID header
  const modifiedRequest = req.clone({
    setHeaders: {
      'X-Correlation-Id': correlationId,
      'X-Request-Id': correlationId,
    },
  });

  // Log for debugging (can be connected to a logging service)
  console.log(`[Request ${correlationId}] ${req.method} ${req.url}`);

  return next(modifiedRequest);
};
