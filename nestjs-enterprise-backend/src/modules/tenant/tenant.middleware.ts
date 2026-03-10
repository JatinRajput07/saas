import { Injectable, NestMiddleware, BadRequestException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenant } from './entities/tenant.entity';

/**
 * Middleware that extracts tenantId from request headers (x-tenant-id)
 * and attaches the resolved tenant to the request object.
 */
@Injectable()
export class TenantMiddleware implements NestMiddleware {
    constructor(
        @InjectRepository(Tenant)
        private readonly tenantRepo: Repository<Tenant>,
    ) { }

    async use(req: Request, res: Response, next: NextFunction) {
        const tenantId = req.headers['x-tenant-id'] as string;

        if (!tenantId) {
            // Allow unauthenticated routes (auth/register, health) to pass without tenant
            (req as any).tenantId = null;
            (req as any).tenant = null;
            return next();
        }

        const tenant = await this.tenantRepo.findOne({ where: { id: tenantId } });
        if (!tenant) {
            throw new BadRequestException(`Tenant "${tenantId}" not found`);
        }

        if (!tenant.isActive) {
            throw new BadRequestException(`Tenant "${tenant.name}" is suspended`);
        }

        (req as any).tenantId = tenant.id;
        (req as any).tenant = tenant;
        next();
    }
}
