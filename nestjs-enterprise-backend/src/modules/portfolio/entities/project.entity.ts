import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'projects', schema: 'portfolio' })
@Index(['tenantId'])
@Index(['categoryId'])
export class Project extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'uuid', nullable: true })
    categoryId: string;

    @Column({ type: 'uuid', nullable: true })
    clientId: string;

    @Column({ type: 'jsonb', nullable: true })
    technologiesUsed: string[];

    @Column({ type: 'enum', enum: ['planning', 'in_progress', 'on_hold', 'completed', 'cancelled'], default: 'planning' })
    status: string;

    @Column({ type: 'enum', enum: ['low', 'medium', 'high', 'critical'], default: 'medium' })
    priority: string;

    @Column({ type: 'date', nullable: true })
    startDate: Date;

    @Column({ type: 'date', nullable: true })
    endDate: Date;

    @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
    budget: number;

    @Column({ type: 'varchar', length: 10, default: 'INR' })
    currency: string;

    @Column({ type: 'uuid', nullable: true })
    projectManagerId: string;

    @Column({ type: 'int', default: 0 })
    completionPercentage: number;

    @Column({ type: 'varchar', length: 500, nullable: true })
    repositoryUrl: string;

    @Column({ type: 'varchar', length: 500, nullable: true })
    liveUrl: string;
}
