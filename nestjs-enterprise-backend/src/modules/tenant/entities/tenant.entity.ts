import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

export enum TenantPlan {
    FREE = 'free',
    STARTER = 'starter',
    PRO = 'pro',
    ENTERPRISE = 'enterprise',
}

@Entity({ name: 'tenants', schema: 'auth' })
export class Tenant extends BaseEntity {
    @Column({ type: 'varchar', length: 255 })
    name: string;

    @Column({ type: 'varchar', length: 100, unique: true })
    slug: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    domain: string;

    @Column({ type: 'varchar', length: 500, nullable: true })
    logoUrl: string;

    @Column({ type: 'enum', enum: TenantPlan, default: TenantPlan.FREE })
    plan: TenantPlan;

    @Column({ default: true })
    isActive: boolean;

    @Column({ type: 'jsonb', nullable: true })
    settings: Record<string, any>;

    @Column({ type: 'varchar', length: 255, nullable: true })
    contactEmail: string;

    @Column({ type: 'varchar', length: 20, nullable: true })
    contactPhone: string;

    @Column({ type: 'date', nullable: true })
    trialEndsAt: Date;
}
