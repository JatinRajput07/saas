import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'project_categories', schema: 'portfolio' })
@Index(['tenantId'])
export class ProjectCategory extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 200 })
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'varchar', length: 7, default: '#6366f1' })
    color: string;

    @Column({ default: true })
    isActive: boolean;
}
