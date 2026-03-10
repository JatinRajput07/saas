import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'login_logs', schema: 'audit' })
@Index(['tenantId'])
@Index(['userId'])
export class LoginLog extends BaseEntity {
    @Column({ type: 'uuid', nullable: true })
    tenantId: string;

    @Column({ type: 'uuid' })
    userId: string;

    @Column({ type: 'varchar', length: 50, nullable: true })
    ipAddress: string;

    @Column({ type: 'text', nullable: true })
    userAgent: string;

    @Column({ type: 'varchar', length: 50, nullable: true })
    deviceType: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    location: string;

    @Column({ type: 'enum', enum: ['success', 'failed', 'blocked'], default: 'success' })
    status: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    failureReason: string;
}
