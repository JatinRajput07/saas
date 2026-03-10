import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'lead_stages', schema: 'sales' })
@Index(['tenantId'])
export class LeadStage extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 100 })
    name: string;

    @Column({ type: 'int', default: 0 })
    order: number;

    @Column({ type: 'varchar', length: 7, default: '#6366f1' })
    color: string;

    @Column({ default: true })
    isActive: boolean;

    @Column({ default: false })
    isDefault: boolean;
}
