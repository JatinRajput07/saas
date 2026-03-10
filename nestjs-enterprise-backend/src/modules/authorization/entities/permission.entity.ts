import { Entity, Column, ManyToMany } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';
import { Role } from './role.entity';

@Entity({ name: 'permissions', schema: 'auth' })
export class Permission extends BaseEntity {
    @Column({ type: 'varchar', length: 150, unique: true })
    name: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    description: string;

    @Column({ type: 'varchar', length: 100 })
    module: string;

    @Column({ type: 'varchar', length: 50 })
    action: string;

    @ManyToMany(() => Role, (r) => r.permissions)
    roles: Role[];
}
