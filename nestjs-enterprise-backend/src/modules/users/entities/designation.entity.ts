import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'designations', schema: 'auth' })
@Index(['tenantId', 'name'], { unique: true })
export class Designation extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 200 })
    name: string;

    @Column({ type: 'int', default: 0 })
    level: number;

    @Column({ type: 'uuid', nullable: true })
    departmentId: string;

    @Column({ default: true })
    isActive: boolean;
}
