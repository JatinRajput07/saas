import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'activity_logs', schema: 'audit' })
@Index(['tenantId'])
@Index(['userId'])
@Index(['action', 'entityType'])
export class ActivityLog extends BaseEntity {
    @Column({ type: 'uuid', nullable: true })
    tenantId: string;

    @Column({ type: 'uuid', nullable: true })
    userId: string;

    @Column({ type: 'varchar', length: 100 })
    action: string; // e.g. user_login, lead_created, deal_updated, workflow_approved

    @Column({ type: 'varchar', length: 100, nullable: true })
    entityType: string; // e.g. 'lead', 'deal', 'user', 'workflow'

    @Column({ type: 'uuid', nullable: true })
    entityId: string;

    @Column({ type: 'varchar', length: 50, nullable: true })
    ipAddress: string;

    @Column({ type: 'jsonb', nullable: true })
    metadata: Record<string, any>;

    @Column({ type: 'varchar', length: 255, nullable: true })
    description: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    traceId: string;
}
