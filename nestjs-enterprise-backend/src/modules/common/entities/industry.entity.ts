import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'industries', schema: 'common' })
export class Industry extends BaseEntity {
    @Column({ type: 'varchar', length: 200, unique: true })
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ default: true })
    isActive: boolean;
}
