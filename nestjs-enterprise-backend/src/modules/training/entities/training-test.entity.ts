import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'training_tests', schema: 'wayofwork' })
@Index(['workflowId'])
export class TrainingTest extends BaseEntity {
    @Column({ type: 'uuid' })
    workflowId: string;

    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'int', default: 70 })
    passingScore: number;

    @Column({ type: 'int', default: 30 })
    timeLimitMinutes: number;

    @Column({ default: true })
    isActive: boolean;
}
