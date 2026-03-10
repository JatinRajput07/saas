import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'tasks', schema: 'sales' })
@Index(['tenantId'])
@Index(['assignedToUserId'])
export class Task extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'enum', enum: ['todo', 'in_progress', 'done', 'cancelled'], default: 'todo' })
    status: string;

    @Column({ type: 'enum', enum: ['low', 'medium', 'high', 'urgent'], default: 'medium' })
    priority: string;

    @Column({ type: 'timestamp', nullable: true })
    dueDate: Date;

    @Column({ type: 'uuid', nullable: true })
    assignedToUserId: string;

    @Column({ type: 'uuid', nullable: true })
    createdByUserId: string;

    @Column({ type: 'uuid', nullable: true })
    leadId: string;

    @Column({ type: 'uuid', nullable: true })
    dealId: string;
}
