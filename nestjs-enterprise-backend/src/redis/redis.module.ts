import { Module, Global } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { CacheModule } from '@nestjs/cache-manager';
import { redisStore } from 'cache-manager-ioredis-yet';

@Global()
@Module({
    imports: [
        CacheModule.registerAsync({
            isGlobal: true,
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: async (configService: ConfigService) => ({
                store: await redisStore({
                    host: configService.get('redis.host'),
                    port: configService.get('redis.port'),
                    ttl: 60 * 1000, // 1 minute default
                }),
            }),
        }),
    ],
    exports: [CacheModule],
})
export class RedisConfigModule { }
