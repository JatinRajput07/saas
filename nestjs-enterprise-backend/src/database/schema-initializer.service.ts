import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class SchemaInitializerService implements OnModuleInit {
    private readonly logger = new Logger(SchemaInitializerService.name);

    constructor(private readonly dataSource: DataSource) { }

    async onModuleInit() {
        const schemas = ['auth', 'sales', 'wayofwork', 'portfolio', 'audit', 'common'];

        for (const schema of schemas) {
            try {
                await this.dataSource.query(`CREATE SCHEMA IF NOT EXISTS "${schema}"`);
                this.logger.log(`✅ Schema "${schema}" ready`);
            } catch (err) {
                this.logger.error(`Failed to create schema "${schema}": ${err}`);
            }
        }
    }
}
