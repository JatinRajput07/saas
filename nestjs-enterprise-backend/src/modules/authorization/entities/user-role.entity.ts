import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'user_roles', schema: 'auth' })
@Index(['userId', 'roleId'], { unique: true })
export class UserRoleEntity extends BaseEntity {
    @Column({ type: 'uuid' })
    userId: string;

    @Column({ type: 'uuid' })
    roleId: string;

    @Column({ type: 'uuid', nullable: true })
    tenantId: string;

    @Column({ type: 'uuid', nullable: true })
    assignedBy: string;
}
