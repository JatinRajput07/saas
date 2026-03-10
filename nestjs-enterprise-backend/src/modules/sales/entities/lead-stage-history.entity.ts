import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'lead_stage_history', schema: 'sales' })
@Index(['leadId'])
@Index(['tenantId'])
export class LeadStageHistory extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'uuid' })
    leadId: string;

    @Column({ type: 'uuid' })
    fromStageId: string;

    @Column({ type: 'uuid' })
    toStageId: string;

    @Column({ type: 'uuid', nullable: true })
    changedByUserId: string;

    @Column({ type: 'text', nullable: true })
    notes: string;
}
