import { Controller, Get, Param, Query, Req, UseGuards } from '@nestjs/common';
import { AuditService } from './audit.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('audit')
@Controller('audit')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AuditController {
    constructor(private readonly auditService: AuditService) { }

    @Get('entity/:entityName/:entityId')
    @ApiOperation({ summary: 'Get change history for a specific entity' })
    findByEntity(@Param('entityName') entityName: string, @Param('entityId') entityId: string) {
        return this.auditService.findByEntity(entityName, entityId);
    }

    @Get('user/:userId')
    @ApiOperation({ summary: 'Get all changes made by a user' })
    findByUser(@Param('userId') userId: string) {
        return this.auditService.findByUser(userId);
    }

    @Get('activities')
    @ApiOperation({ summary: 'Get recent activity logs' })
    findActivities(@Query('limit') limit: number, @Req() req: any) {
        return this.auditService.findActivities(req.tenantId, limit || 50);
    }

    @Get('login-history/:userId')
    @ApiOperation({ summary: 'Get login history for a user' })
    findLoginHistory(@Param('userId') userId: string) {
        return this.auditService.findLoginHistory(userId);
    }
}
