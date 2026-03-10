import { Global, Module } from '@nestjs/common';
import { NatsBrokerService } from './nats-broker.service';

@Global()
@Module({
    providers: [NatsBrokerService],
    exports: [NatsBrokerService],
})
export class MessagingModule { }
