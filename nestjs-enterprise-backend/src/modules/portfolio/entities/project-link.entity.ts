import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'project_links', schema: 'portfolio' })
@Index(['projectId'])
export class ProjectLink extends BaseEntity {
    @Column({ type: 'uuid' })
    projectId: string;

    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 255 })
    title: string;

    @Column({ type: 'varchar', length: 500 })
    url: string;

    @Column({ type: 'enum', enum: ['demo', 'repository', 'documentation', 'design', 'other'], default: 'other' })
    type: string;
}
