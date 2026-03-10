import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'workflow_files', schema: 'wayofwork' })
@Index(['workflowId'])
export class WorkflowFile extends BaseEntity {
    @Column({ type: 'uuid' })
    workflowId: string;

    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 255 })
    fileName: string;

    @Column({ type: 'varchar', length: 500 })
    fileUrl: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    fileType: string;

    @Column({ type: 'bigint', default: 0 })
    fileSize: number;

    @Column({ type: 'uuid', nullable: true })
    uploadedBy: string;
}
