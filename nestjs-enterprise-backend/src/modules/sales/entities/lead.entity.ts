import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

export enum LeadType {
    INBOUND = 'inbound',
    OUTBOUND = 'outbound',
    WEBSITE = 'website',
}

@Entity({ name: 'leads', schema: 'sales' })
@Index(['tenantId'])
@Index(['stageId'])
@Index(['assignedToUserId'])
export class Lead extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 200 })
    name: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    email: string;

    @Column({ type: 'varchar', length: 20, nullable: true })
    phone: string;

    @Column({ type: 'varchar', length: 200, nullable: true })
    companyName: string;

    @Column({ type: 'varchar', length: 150, nullable: true })
    designation: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'enum', enum: LeadType, default: LeadType.INBOUND })
    type: LeadType;

    @Column({ type: 'uuid', nullable: true })
    sourceId: string;

    @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
    estimatedValue: number;

    @Column({ type: 'uuid', nullable: true })
    companyId: string;

    @Column({ type: 'uuid', nullable: true })
    contactId: string;

    @Column({ type: 'uuid', nullable: true })
    stageId: string;

    @Column({ type: 'uuid', nullable: true })
    assignedToUserId: string;

    @Column({ type: 'enum', enum: ['low', 'medium', 'high', 'critical'], default: 'medium' })
    priority: string;

    @Column({ type: 'uuid', nullable: true })
    convertedFromQuickLeadId: string;

    @Column({ type: 'uuid', nullable: true })
    convertedToDealId: string;

    @Column({ type: 'uuid', nullable: true })
    createdByUserId: string;
}
