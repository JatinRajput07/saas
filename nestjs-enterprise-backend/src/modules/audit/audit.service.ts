import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EntityChange } from './entities/entity-change.entity';
import { ActivityLog } from './entities/activity-log.entity';
import { LoginLog } from './entities/login-log.entity';

@Injectable()
export class AuditService {
    private readonly logger = new Logger(AuditService.name);

    constructor(
        @InjectRepository(EntityChange) private readonly changeRepo: Repository<EntityChange>,
        @InjectRepository(ActivityLog) private readonly activityRepo: Repository<ActivityLog>,
        @InjectRepository(LoginLog) private readonly loginRepo: Repository<LoginLog>,
    ) { }

    // ── Entity Changes ──
    async logChange(data: Partial<EntityChange>) {
        try {
            return this.changeRepo.save(this.changeRepo.create(data));
        } catch (err) {
            this.logger.error(`Failed to log entity change: ${err}`);
        }
    }

    async findByEntity(entityName: string, entityId: string) {
        return this.changeRepo.find({
            where: { entityName, entityId }, order: { createdAt: 'DESC' } as any,
        });
    }

    async findByUser(userId: string) {
        return this.changeRepo.find({
            where: { userId }, order: { createdAt: 'DESC' } as any, take: 100,
        });
    }

    // ── Activity Logs ──
    async logActivity(data: Partial<ActivityLog>) {
        try {
            return this.activityRepo.save(this.activityRepo.create(data));
        } catch (err) {
            this.logger.error(`Failed to log activity: ${err}`);
        }
    }

    async findActivities(tenantId: string, limit = 50) {
        return this.activityRepo.find({
            where: { tenantId }, order: { createdAt: 'DESC' } as any, take: limit,
        });
    }

    // ── Login Logs ──
    async logLogin(data: Partial<LoginLog>) {
        try {
            return this.loginRepo.save(this.loginRepo.create(data));
        } catch (err) {
            this.logger.error(`Failed to log login: ${err}`);
        }
    }

    async findLoginHistory(userId: string, limit = 20) {
        return this.loginRepo.find({
            where: { userId }, order: { createdAt: 'DESC' } as any, take: limit,
        });
    }
}
