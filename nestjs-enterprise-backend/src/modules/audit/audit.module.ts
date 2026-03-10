import { Module, Global } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ActivityLog } from './entities/activity-log.entity';
import { EntityChange } from './entities/entity-change.entity';
import { LoginLog } from './entities/login-log.entity';
import { AuditService } from './audit.service';
import { AuditController } from './audit.controller';

@Global()
@Module({
    imports: [TypeOrmModule.forFeature([ActivityLog, EntityChange, LoginLog])],
    controllers: [AuditController],
    providers: [AuditService],
    exports: [AuditService, TypeOrmModule],
})
export class AuditModule { }
