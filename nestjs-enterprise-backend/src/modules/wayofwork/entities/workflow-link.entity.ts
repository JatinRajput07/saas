import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'workflow_links', schema: 'wayofwork' })
@Index(['workflowId'])
export class WorkflowLink extends BaseEntity {
    @Column({ type: 'uuid' })
    workflowId: string;

    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @Column({ type: 'varchar', length: 500 })
    url: string;

    @Column({ type: 'enum', enum: ['video', 'document', 'reference', 'other'], default: 'reference' })
    type: string;
}
