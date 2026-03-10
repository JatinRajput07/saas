import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'activity_logs', schema: 'audit' })
@Index(['userId', 'tenantId'])
@Index(['action', 'module'])
export class ActivityLog extends BaseEntity {
    @Column({ type: 'uuid', nullable: true })
    userId: string;

    @Column({ type: 'uuid', nullable: true })
    tenantId: string;

    @Column({ type: 'varchar', length: 100 })
    action: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    module: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    entityType: string;

    @Column({ type: 'uuid', nullable: true })
    entityId: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    description: string;

    @Column({ type: 'jsonb', nullable: true })
    metadata: Record<string, any>;

    @Column({ type: 'varchar', length: 50, nullable: true })
    ipAddress: string;

    @Column({ type: 'varchar', length: 500, nullable: true })
    userAgent: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    traceId: string;
}
