import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'lead_sources', schema: 'sales' })
@Index(['tenantId'])
export class LeadSource extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 150 })
    name: string; // e.g. Website, Referral, LinkedIn, Cold Call, Trade Show

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ default: true })
    isActive: boolean;
}
