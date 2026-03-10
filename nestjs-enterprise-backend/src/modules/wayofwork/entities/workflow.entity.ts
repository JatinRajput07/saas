import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

export enum WorkflowStatus {
    PENDING = 'pending',
    APPROVED = 'approved',
    REJECTED = 'rejected',
}

@Entity({ name: 'workflows', schema: 'wayofwork' })
@Index(['tenantId'])
@Index(['status'])
@Index(['departmentId'])
export class Workflow extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @Column({ type: 'uuid', nullable: true })
    departmentId: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'text', nullable: true })
    responsibilities: string;

    @Column({ type: 'jsonb', nullable: true })
    toolsUsed: string[];

    @Column({ type: 'varchar', length: 50, nullable: true })
    frequency: string;

    @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
    valuePercentage: number;

    @Column({ type: 'enum', enum: WorkflowStatus, default: WorkflowStatus.PENDING })
    status: WorkflowStatus;

    @Column({ type: 'uuid' })
    createdBy: string;
}
