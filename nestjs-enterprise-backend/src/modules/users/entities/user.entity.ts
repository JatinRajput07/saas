import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';
import { Exclude } from 'class-transformer';

export enum UserStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    SUSPENDED = 'suspended',
    PENDING = 'pending',
}

@Entity({ name: 'users', schema: 'auth' })
@Index(['tenantId'])
@Index(['email'], { unique: true })
@Index(['managerId'])
export class User extends BaseEntity {
    @Column({ type: 'uuid', nullable: true })
    tenantId: string;

    @Column({ type: 'varchar', length: 255 })
    name: string;

    @Column({ type: 'varchar', length: 255, unique: true })
    email: string;

    @Column({ type: 'varchar', length: 20, nullable: true })
    phone: string;

    @Column()
    @Exclude({ toPlainOnly: true })
    password: string;

    @Column({ type: 'uuid', nullable: true })
    departmentId: string;

    @Column({ type: 'uuid', nullable: true })
    designationId: string;

    @Column({ type: 'uuid', nullable: true })
    managerId: string;

    @Column({ type: 'enum', enum: UserStatus, default: UserStatus.ACTIVE })
    status: UserStatus;

    @Column({ type: 'varchar', length: 500, nullable: true })
    avatarUrl: string;

    @Column({ type: 'timestamp', nullable: true })
    lastLoginAt: Date;
}
