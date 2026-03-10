import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'training_results', schema: 'wayofwork' })
@Index(['assignmentId'])
@Index(['userId'])
export class TrainingResult extends BaseEntity {
    @Column({ type: 'uuid' })
    assignmentId: string;

    @Column({ type: 'uuid' })
    testId: string;

    @Column({ type: 'uuid' })
    userId: string;

    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'int' })
    totalQuestions: number;

    @Column({ type: 'int' })
    correctAnswers: number;

    @Column({ type: 'int' })
    score: number;

    @Column({ default: false })
    passed: boolean;

    @Column({ type: 'int', nullable: true })
    timeTakenSeconds: number;
}
