import { Entity, Column, ManyToMany, JoinTable, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';
import { Permission } from './permission.entity';

@Entity({ name: 'roles', schema: 'auth' })
@Index(['tenantId', 'name'], { unique: true })
export class Role extends BaseEntity {
    @Column({ type: 'uuid', nullable: true })
    tenantId: string;

    @Column({ type: 'varchar', length: 100 })
    name: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    description: string;

    @Column({ default: true })
    isActive: boolean;

    @Column({ default: false })
    isSystemRole: boolean;

    @ManyToMany(() => Permission, (p) => p.roles, { eager: true })
    @JoinTable({
        name: 'role_permissions',
        schema: 'auth',
        joinColumn: { name: 'roleId', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'permissionId', referencedColumnName: 'id' },
    })
    permissions: Permission[];
}
