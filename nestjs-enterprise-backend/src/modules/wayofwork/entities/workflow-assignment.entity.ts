import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'workflow_assignments', schema: 'wayofwork' })
@Index(['workflowId', 'assignedToUserId'])
export class WorkflowAssignment extends BaseEntity {
    @Column({ type: 'uuid' })
    workflowId: string;

    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'uuid' })
    assignedToUserId: string;

    @Column({ type: 'uuid' })
    assignedByUserId: string;

    @Column({ type: 'timestamp', nullable: true })
    dueDate: Date;

    @Column({ type: 'enum', enum: ['assigned', 'in_progress', 'completed'], default: 'assigned' })
    status: string;

    @Column({ type: 'timestamp', nullable: true })
    completedAt: Date;
}
