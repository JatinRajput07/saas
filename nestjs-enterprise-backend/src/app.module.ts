import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import configuration from './config/configuration';
import { DatabaseConfigService } from './database/database.config';
import { SchemaInitializerService } from './database/schema-initializer.service';
import { LoggerModule } from './logger/logger.module';
import { RedisConfigModule } from './redis/redis.module';
import { BullQueueModule } from './queues/queues.module';
import { SharedModule } from './shared/shared.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// ── Infrastructure ──
import { EventsModule } from './events/events.module';
import { MessagingModule } from './messaging/messaging.module';
import { CqrsConfigModule } from './cqrs/cqrs.module';
import { HealthModule } from './health/health.module';
import { EventStoreEntity } from './cqrs/event-store.entity';
import { EventStoreService } from './cqrs/event-store.service';

// ── Auth & Core (auth schema) ──
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { TenantModule } from './modules/tenant/tenant.module';
import { AuthorizationModule } from './modules/authorization/authorization.module';

// ── Business Modules ──
import { SalesModule } from './modules/sales/sales.module';
import { WayOfWorkModule } from './modules/wayofwork/wayofwork.module';
import { TrainingModule } from './modules/training/training.module';
import { PortfolioModule } from './modules/portfolio/portfolio.module';
import { CommonModule } from './modules/common/common.module';

// ── System (audit schema) ──
import { ActivityModule } from './modules/activity/activity.module';
import { AuditModule } from './modules/audit/audit.module';

// ── Realtime ──
import { WebsocketsModule } from './websockets/websockets.module';
import { WebrtcModule } from './webrtc/webrtc.module';

@Module({
  imports: [
    // Core
    ConfigModule.forRoot({ isGlobal: true, load: [configuration] }),
    TypeOrmModule.forRootAsync({ useClass: DatabaseConfigService }),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),

    // Infrastructure
    LoggerModule,
    RedisConfigModule,
    BullQueueModule,
    EventsModule,
    MessagingModule,
    CqrsConfigModule,
    HealthModule,

    // Auth & Core (auth schema)
    TenantModule,
    AuthorizationModule,
    UsersModule,
    AuthModule,

    // Business Modules
    SalesModule,         // sales schema
    WayOfWorkModule,     // wayofwork schema
    TrainingModule,      // wayofwork schema (training tables)
    PortfolioModule,     // portfolio schema
    CommonModule,        // common schema

    // System (audit schema)
    ActivityModule,
    AuditModule,

    // Realtime
    WebsocketsModule,
    WebrtcModule,
    SharedModule,

    // Event Store
    TypeOrmModule.forFeature([EventStoreEntity]),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    EventStoreService,
    SchemaInitializerService,
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule { }
