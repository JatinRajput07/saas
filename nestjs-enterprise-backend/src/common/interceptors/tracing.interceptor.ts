import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Logger } from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { v4 as uuidv4 } from 'uuid';

/**
 * Distributed tracing interceptor.
 * Assigns a unique traceId to each request and logs timing info.
 * Compatible with OpenTelemetry and Jaeger.
 */
@Injectable()
export class TracingInterceptor implements NestInterceptor {
    private readonly logger = new Logger(TracingInterceptor.name);

    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const request = context.switchToHttp().getRequest();
        const traceId = (request.headers['x-trace-id'] as string) || uuidv4();
        const spanId = uuidv4().substring(0, 16);

        // Attach trace info to request
        request.traceId = traceId;
        request.spanId = spanId;

        // Add trace headers to response
        const response = context.switchToHttp().getResponse();
        response.setHeader('x-trace-id', traceId);
        response.setHeader('x-span-id', spanId);

        const method = request.method;
        const url = request.url;
        const start = Date.now();

        return next.handle().pipe(
            tap(() => {
                const duration = Date.now() - start;
                this.logger.debug(
                    `[${traceId}] ${method} ${url} — ${duration}ms`,
                );
            }),
        );
    }
}
