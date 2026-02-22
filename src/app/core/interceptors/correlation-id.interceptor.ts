import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
//import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CorrelationIdInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Generate a unique correlation ID for each request
    const correlationId = uuidv4();

    // Clone the request and add the correlation ID header
    const modifiedRequest = request.clone({
      setHeaders: {
        'X-Correlation-Id': correlationId,
        'X-Request-Id': correlationId,
      },
    });

    // Log for debugging (can be connected to a logging service)
    console.log(`[Request ${correlationId}] ${request.method} ${request.url}`);

    return next.handle(modifiedRequest);
  }
}
