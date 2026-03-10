import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'activities', schema: 'sales' })
@Index(['tenantId'])
@Index(['leadId', 'dealId'])
export class SalesActivity extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'enum', enum: ['call', 'email', 'meeting', 'note', 'task', 'follow_up', 'demo', 'other'], default: 'note' })
    type: string;

    @Column({ type: 'varchar', length: 255 })
    subject: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'timestamp', nullable: true })
    scheduledAt: Date;

    @Column({ type: 'timestamp', nullable: true })
    completedAt: Date;

    @Column({ type: 'enum', enum: ['pending', 'completed', 'cancelled'], default: 'pending' })
    status: string;

    @Column({ type: 'uuid', nullable: true })
    leadId: string;

    @Column({ type: 'uuid', nullable: true })
    dealId: string;

    @Column({ type: 'uuid', nullable: true })
    contactId: string;

    @Column({ type: 'uuid', nullable: true })
    companyId: string;

    @Column({ type: 'uuid', nullable: true })
    assignedToUserId: string;

    @Column({ type: 'uuid', nullable: true })
    createdByUserId: string;
}
