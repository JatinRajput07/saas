import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'workflow_reviews', schema: 'wayofwork' })
@Index(['workflowId'])
export class WorkflowReview extends BaseEntity {
    @Column({ type: 'uuid' })
    workflowId: string;

    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'uuid' })
    reviewedBy: string;

    @Column({ type: 'enum', enum: ['approved', 'rejected', 'revision_requested'] })
    decision: string;

    @Column({ type: 'text', nullable: true })
    comments: string;
}
