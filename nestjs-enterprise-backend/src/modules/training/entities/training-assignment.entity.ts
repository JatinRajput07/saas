import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

export enum TrainingStatus {
    ASSIGNED = 'assigned',
    IN_PROGRESS = 'in_progress',
    TEST_PENDING = 'test_pending',
    PASSED = 'passed',
    FAILED = 'failed',
}

@Entity({ name: 'training_assignments', schema: 'wayofwork' })
@Index(['tenantId'])
@Index(['assignedToUserId', 'status'])
export class TrainingAssignment extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'uuid' })
    workflowId: string;

    @Column({ type: 'uuid' })
    assignedToUserId: string;

    @Column({ type: 'uuid' })
    assignedByUserId: string;

    @Column({ type: 'enum', enum: TrainingStatus, default: TrainingStatus.ASSIGNED })
    status: TrainingStatus;

    @Column({ type: 'timestamp', nullable: true })
    dueDate: Date;

    @Column({ type: 'timestamp', nullable: true })
    startedAt: Date;

    @Column({ type: 'timestamp', nullable: true })
    completedAt: Date;

    @Column({ type: 'int', nullable: true })
    testScore: number;

    @Column({ type: 'int', default: 70 })
    passingScore: number;

    @Column({ type: 'int', default: 0 })
    attempts: number;
}
