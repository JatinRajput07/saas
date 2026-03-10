import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'training_answers', schema: 'wayofwork' })
@Index(['resultId'])
export class TrainingAnswer extends BaseEntity {
    @Column({ type: 'uuid' })
    resultId: string;

    @Column({ type: 'uuid' })
    questionId: string;

    @Column({ type: 'int' })
    selectedOptionIndex: number;

    @Column({ default: false })
    isCorrect: boolean;

    @Column({ type: 'int', default: 0 })
    pointsAwarded: number;
}
