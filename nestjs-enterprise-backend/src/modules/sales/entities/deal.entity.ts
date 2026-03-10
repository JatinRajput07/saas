import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'deals', schema: 'sales' })
@Index(['tenantId'])
@Index(['stageId'])
export class Deal extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
    value: number;

    @Column({ type: 'varchar', length: 10, default: 'INR' })
    currency: string;

    @Column({ type: 'uuid', nullable: true })
    stageId: string;

    @Column({ type: 'date', nullable: true })
    expectedCloseDate: Date;

    @Column({ type: 'date', nullable: true })
    actualCloseDate: Date;

    @Column({ type: 'uuid', nullable: true })
    companyId: string;

    @Column({ type: 'uuid', nullable: true })
    contactId: string;

    @Column({ type: 'uuid', nullable: true })
    leadId: string;

    @Column({ type: 'uuid', nullable: true })
    assignedToUserId: string;

    @Column({ type: 'enum', enum: ['open', 'won', 'lost'], default: 'open' })
    status: string;
}
