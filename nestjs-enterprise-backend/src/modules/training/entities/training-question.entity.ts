import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'training_questions', schema: 'wayofwork' })
@Index(['testId'])
export class TrainingQuestion extends BaseEntity {
    @Column({ type: 'uuid' })
    testId: string;

    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'text' })
    question: string;

    @Column({ type: 'jsonb' })
    options: string[];

    @Column({ type: 'int' })
    correctOptionIndex: number;

    @Column({ type: 'int', default: 1 })
    points: number;

    @Column({ type: 'int', default: 0 })
    order: number;
}
