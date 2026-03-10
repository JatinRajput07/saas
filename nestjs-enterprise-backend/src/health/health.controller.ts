import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { DataSource } from 'typeorm';

@ApiTags('health')
@Controller('health')
export class HealthController {
    constructor(private readonly dataSource: DataSource) { }

    @Get()
    @ApiOperation({ summary: 'Health check' })
    async check() {
        const checks: Record<string, string> = {};

        // Database check
        try {
            await this.dataSource.query('SELECT 1');
            checks.database = 'healthy';
        } catch {
            checks.database = 'unhealthy';
        }

        const allHealthy = Object.values(checks).every((v) => v === 'healthy');

        return {
            status: allHealthy ? 'healthy' : 'degraded',
            timestamp: new Date().toISOString(),
            uptime: process.uptime(),
            checks,
        };
    }

    @Get('ready')
    @ApiOperation({ summary: 'Readiness probe' })
    async readiness() {
        try {
            await this.dataSource.query('SELECT 1');
            return { status: 'ready' };
        } catch {
            return { status: 'not ready' };
        }
    }

    @Get('live')
    @ApiOperation({ summary: 'Liveness probe' })
    liveness() {
        return { status: 'alive', uptime: process.uptime() };
    }
}
