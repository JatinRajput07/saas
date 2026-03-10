import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';

@Injectable()
export class DatabaseConfigService implements TypeOrmOptionsFactory {
    constructor(private readonly configService: ConfigService) { }

    createTypeOrmOptions(): TypeOrmModuleOptions {
        const dbConfig = this.configService.get('database');
        return {
            type: 'postgres',
            host: dbConfig.host,
            port: dbConfig.port,
            username: dbConfig.username,
            password: dbConfig.password,
            database: dbConfig.name,
            entities: [__dirname + '/../**/*.entity{.ts,.js}'],
            synchronize: false, // Use migrations in production
            migrationsRun: true,
            migrations: [__dirname + '/migrations/**/*{.ts,.js}'],
            poolSize: 10,
        };
    }
}
