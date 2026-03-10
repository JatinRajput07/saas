import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OnEvent } from '@nestjs/event-emitter';
import { ActivityLog } from './entities/activity-log.entity';
import type { DomainEvent } from '../../events/event-publisher.service';

@Injectable()
export class ActivityService {
    private readonly logger = new Logger(ActivityService.name);

    constructor(
        @InjectRepository(ActivityLog)
        private readonly activityRepo: Repository<ActivityLog>,
    ) { }

    /** Automatically captures all domain events into the activity log */
    @OnEvent('domain.event')
    async handleDomainEvent(event: DomainEvent) {
        try {
            const log = this.activityRepo.create({
                userId: event.userId,
                tenantId: event.tenantId,
                action: event.eventName,
                module: event.eventName.split('.')[0] || 'system',
                description: `Event: ${event.eventName}`,
                metadata: event.payload,
                traceId: event.traceId,
            });
            await this.activityRepo.save(log);
        } catch (err) {
            this.logger.error(`Failed to log activity: ${err}`);
        }
    }

    async findByUser(userId: string): Promise<ActivityLog[]> {
        return this.activityRepo.find({
            where: { userId },
            order: { createdAt: 'DESC' },
            take: 100,
        });
    }

    async findByTenant(tenantId: string): Promise<ActivityLog[]> {
        return this.activityRepo.find({
            where: { tenantId },
            order: { createdAt: 'DESC' },
            take: 100,
        });
    }
}
