import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'contacts', schema: 'sales' })
@Index(['tenantId'])
@Index(['companyId'])
export class Contact extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 150 })
    firstName: string;

    @Column({ type: 'varchar', length: 150 })
    lastName: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    email: string;

    @Column({ type: 'varchar', length: 20, nullable: true })
    phone: string;

    @Column({ type: 'varchar', length: 150, nullable: true })
    designation: string;

    @Column({ type: 'uuid', nullable: true })
    companyId: string;

    @Column({ type: 'text', nullable: true })
    address: string;

    @Column({ type: 'text', nullable: true })
    notes: string;

    @Column({ default: true })
    isActive: boolean;
}
