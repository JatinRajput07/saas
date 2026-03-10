import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'deal_stages', schema: 'sales' })
@Index(['tenantId'])
export class DealStage extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'varchar', length: 100 })
    name: string;

    @Column({ type: 'int', default: 0 })
    order: number;

    @Column({ type: 'int', default: 0 })
    probability: number;

    @Column({ type: 'varchar', length: 7, default: '#8b5cf6' })
    color: string;

    @Column({ default: true })
    isActive: boolean;

    @Column({ default: false })
    isWonStage: boolean;

    @Column({ default: false })
    isLostStage: boolean;
}
