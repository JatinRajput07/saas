import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../database/entities/base.entity';

/**
 * Event store for event sourcing.
 * Stores all domain events to allow state reconstruction.
 */
@Entity('event_store')
@Index(['aggregateType', 'aggregateId'])
export class EventStoreEntity extends BaseEntity {
    @Column({ type: 'varchar', length: 100 })
    aggregateType: string; // e.g. 'User', 'Deal'

    @Column({ type: 'uuid' })
    aggregateId: string;

    @Column({ type: 'varchar', length: 100 })
    eventType: string; // e.g. 'UserCreated', 'DealUpdated'

    @Column({ type: 'jsonb' })
    payload: Record<string, any>;

    @Column({ type: 'int' })
    version: number;

    @Column({ type: 'uuid', nullable: true })
    userId: string;

    @Column({ type: 'uuid', nullable: true })
    tenantId: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    traceId: string;
}
