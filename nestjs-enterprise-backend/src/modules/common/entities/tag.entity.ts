import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'tags', schema: 'common' })
@Index(['tenantId'])
export class Tag extends BaseEntity {
    @Column({ type: 'uuid', nullable: true })
    tenantId: string;

    @Column({ type: 'varchar', length: 100 })
    name: string;

    @Column({ type: 'varchar', length: 7, default: '#6366f1' })
    color: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    module: string; // sales, portfolio, wayofwork

    @Column({ default: true })
    isActive: boolean;
}
