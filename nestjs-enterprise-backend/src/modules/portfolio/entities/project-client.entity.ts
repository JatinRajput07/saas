import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'project_clients', schema: 'portfolio' })
@Index(['tenantId'])
export class ProjectClient extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 255 })
    companyName: string;

    @Column({ type: 'varchar', length: 200, nullable: true })
    contactPerson: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    email: string;

    @Column({ type: 'varchar', length: 20, nullable: true })
    phone: string;

    @Column({ type: 'text', nullable: true })
    address: string;

    @Column({ type: 'varchar', length: 300, nullable: true })
    website: string;

    @Column({ type: 'varchar', length: 200, nullable: true })
    industry: string;

    @Column({ default: true })
    isActive: boolean;
}
