import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'companies', schema: 'sales' })
@Index(['tenantId'])
export class Company extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 255 })
    name: string;

    @Column({ type: 'varchar', length: 200, nullable: true })
    industry: string;

    @Column({ type: 'varchar', length: 300, nullable: true })
    website: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    email: string;

    @Column({ type: 'varchar', length: 20, nullable: true })
    phone: string;

    @Column({ type: 'text', nullable: true })
    address: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    city: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    state: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    country: string;

    @Column({ type: 'varchar', length: 500, nullable: true })
    logoUrl: string;

    @Column({ type: 'int', nullable: true })
    employeeCount: number;

    @Column({ type: 'decimal', precision: 15, scale: 2, nullable: true })
    annualRevenue: number;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ type: 'uuid', nullable: true })
    assignedToUserId: string;

    @Column({ default: true })
    isActive: boolean;
}
