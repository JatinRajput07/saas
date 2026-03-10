import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';

/**
 * ABAC Guard — ensures the requesting user belongs to the same tenant
 * as the resource being accessed. Prevents cross-tenant data leaks.
 */
@Injectable()
export class TenantGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const user = request.user;
        const tenantId = request.tenantId;

        // Skip for super admins or unauthenticated routes
        if (!user || user.role === 'super_admin') return true;
        if (!tenantId) return true;

        if (user.tenantId && user.tenantId !== tenantId) {
            throw new ForbiddenException('Cross-tenant access denied');
        }

        return true;
    }
}
