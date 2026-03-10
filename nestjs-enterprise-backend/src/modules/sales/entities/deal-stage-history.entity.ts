import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'deal_stage_history', schema: 'sales' })
@Index(['dealId'])
@Index(['tenantId'])
export class DealStageHistory extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'uuid' })
    dealId: string;

    @Column({ type: 'uuid' })
    fromStageId: string;

    @Column({ type: 'uuid' })
    toStageId: string;

    @Column({ type: 'uuid', nullable: true })
    changedByUserId: string;

    @Column({ type: 'text', nullable: true })
    notes: string;
}
