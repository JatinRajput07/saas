import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Role } from './entities/role.entity';
import { Permission } from './entities/permission.entity';
import { AbacPolicy } from './entities/abac-policy.entity';
import { UserRoleEntity } from './entities/user-role.entity';
import { PermissionsGuard } from './guards/permissions.guard';
import { TenantGuard } from './guards/tenant.guard';

@Module({
    imports: [TypeOrmModule.forFeature([Role, Permission, AbacPolicy, UserRoleEntity])],
    providers: [PermissionsGuard, TenantGuard],
    exports: [TypeOrmModule, PermissionsGuard, TenantGuard],
})
export class AuthorizationModule { }
