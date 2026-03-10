import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'departments', schema: 'auth' })
@Index(['tenantId', 'name'], { unique: true })
export class Department extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 200 })
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'uuid', nullable: true })
    headOfDepartmentId: string;

    @Column({ default: true })
    isActive: boolean;
}
