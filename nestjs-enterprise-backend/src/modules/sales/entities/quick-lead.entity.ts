import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'quick_leads', schema: 'sales' })
@Index(['tenantId'])
export class QuickLead extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 200 })
    name: string;

    @Column({ type: 'varchar', length: 20 })
    phone: string;

    @Column({ type: 'varchar', length: 200, nullable: true })
    source: string;

    @Column({ default: false })
    isConverted: boolean;

    @Column({ type: 'uuid', nullable: true })
    convertedToLeadId: string;

    @Column({ type: 'uuid', nullable: true })
    createdByUserId: string;
}
