import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EmailProcessor } from './email.processor';

@Module({
    imports: [
        BullModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: async (configService: ConfigService) => ({
                connection: {
                    host: configService.get('redis.host'),
                    port: configService.get('redis.port'),
                },
            }),
        }),
        BullModule.registerQueue({
            name: 'email',
        }),
        BullModule.registerQueue({
            name: 'notification',
        }),
    ],
    providers: [EmailProcessor],
    exports: [BullModule, EmailProcessor],
})
export class BullQueueModule { }
