import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventStoreEntity } from './event-store.entity';

@Injectable()
export class EventStoreService {
    private readonly logger = new Logger(EventStoreService.name);

    constructor(
        @InjectRepository(EventStoreEntity)
        private readonly eventStoreRepo: Repository<EventStoreEntity>,
    ) { }

    /** Append a new domain event to the store */
    async append(params: {
        aggregateType: string;
        aggregateId: string;
        eventType: string;
        payload: Record<string, any>;
        userId?: string;
        tenantId?: string;
        traceId?: string;
    }): Promise<EventStoreEntity> {
        // Get the next version for this aggregate
        const lastEvent = await this.eventStoreRepo.findOne({
            where: { aggregateType: params.aggregateType, aggregateId: params.aggregateId },
            order: { version: 'DESC' },
        });
        const version = lastEvent ? lastEvent.version + 1 : 1;

        const event = this.eventStoreRepo.create({ ...params, version });
        return this.eventStoreRepo.save(event);
    }

    /** Retrieve all events for a given aggregate to rebuild state */
    async getEvents(aggregateType: string, aggregateId: string): Promise<EventStoreEntity[]> {
        return this.eventStoreRepo.find({
            where: { aggregateType, aggregateId },
            order: { version: 'ASC' },
        });
    }

    /** Replay events from a specific version */
    async getEventsFromVersion(
        aggregateType: string,
        aggregateId: string,
        fromVersion: number,
    ): Promise<EventStoreEntity[]> {
        return this.eventStoreRepo
            .createQueryBuilder('e')
            .where('e.aggregateType = :aggregateType', { aggregateType })
            .andWhere('e.aggregateId = :aggregateId', { aggregateId })
            .andWhere('e.version >= :fromVersion', { fromVersion })
            .orderBy('e.version', 'ASC')
            .getMany();
    }
}
