import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'subcategories', schema: 'common' })
@Index(['categoryId'])
export class Subcategory extends BaseEntity {
    @Column({ type: 'uuid' })
    categoryId: string;

    @Column({ type: 'uuid', nullable: true })
    tenantId: string;

    @Column({ type: 'varchar', length: 200 })
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ default: true })
    isActive: boolean;
}
