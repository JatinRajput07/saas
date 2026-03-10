import { Module } from '@nestjs/common';
import { WebsocketsGateway } from './websockets.gateway';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
    imports: [
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                secret: configService.get<string>('jwt.secret'),
            }),
        }),
    ],
    providers: [WebsocketsGateway],
    exports: [WebsocketsGateway],
})
export class WebsocketsModule { }
