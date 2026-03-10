import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'user_sessions', schema: 'auth' })
@Index(['userId'])
@Index(['tenantId'])
export class UserSession extends BaseEntity {
    @Column({ type: 'uuid' })
    userId: string;

    @Column({ type: 'uuid', nullable: true })
    tenantId: string;

    @Column({ type: 'varchar', length: 500 })
    token: string;

    @Column({ type: 'varchar', length: 50, nullable: true })
    ipAddress: string;

    @Column({ type: 'text', nullable: true })
    userAgent: string;

    @Column({ type: 'varchar', length: 50, nullable: true })
    deviceType: string;

    @Column({ type: 'timestamp' })
    expiresAt: Date;

    @Column({ type: 'timestamp', nullable: true })
    lastActivityAt: Date;

    @Column({ default: true })
    isActive: boolean;
}
