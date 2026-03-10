import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Inject } from '@nestjs/common';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';

/**
 * Multi-layer cache interceptor.
 * Supports TTL-based caching with Redis.
 */
@Injectable()
export class MultiLayerCacheInterceptor implements NestInterceptor {
    constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) { }

    async intercept(context: ExecutionContext, next: CallHandler): Promise<Observable<any>> {
        const request = context.switchToHttp().getRequest();

        // Only cache GET requests
        if (request.method !== 'GET') {
            return next.handle();
        }

        const cacheKey = `api:${request.url}:${request.headers['x-tenant-id'] || 'global'}`;

        // Check cache
        const cached = await this.cacheManager.get(cacheKey);
        if (cached) {
            return of(cached);
        }

        // Execute and cache result
        return next.handle().pipe(
            tap(async (data) => {
                await this.cacheManager.set(cacheKey, data, 60); // 60s TTL
            }),
        );
    }
}
