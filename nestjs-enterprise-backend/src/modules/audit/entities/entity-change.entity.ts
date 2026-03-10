import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'entity_changes', schema: 'audit' })
@Index(['tenantId'])
@Index(['entityName', 'entityId'])
export class EntityChange extends BaseEntity {
    @Column({ type: 'uuid', nullable: true })
    tenantId: string;

    @Column({ type: 'uuid', nullable: true })
    userId: string;

    @Column({ type: 'varchar', length: 100 })
    entityName: string;

    @Column({ type: 'uuid' })
    entityId: string;

    @Column({ type: 'varchar', length: 50 })
    action: string; // create, update, delete

    @Column({ type: 'jsonb', nullable: true })
    before: Record<string, any>;

    @Column({ type: 'jsonb', nullable: true })
    after: Record<string, any>;

    @Column({ type: 'jsonb', nullable: true })
    changedFields: string[];

    @Column({ type: 'varchar', length: 100, nullable: true })
    traceId: string;

    @Column({ type: 'varchar', length: 50, nullable: true })
    ipAddress: string;
}
