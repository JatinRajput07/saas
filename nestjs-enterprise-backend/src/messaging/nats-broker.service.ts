import { Injectable, Logger, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { connect, NatsConnection, StringCodec, Subscription } from 'nats';

/**
 * NATS Message Broker Service.
 * Handles distributed event publishing and subscription across microservices.
 * Falls back gracefully if NATS is not available.
 */
@Injectable()
export class NatsBrokerService implements OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(NatsBrokerService.name);
    private connection: NatsConnection | null = null;
    private readonly codec = StringCodec();
    private subscriptions: Subscription[] = [];

    constructor(private readonly configService: ConfigService) { }

    async onModuleInit() {
        const natsUrl = this.configService.get<string>('NATS_URL') || 'nats://127.0.0.1:4222';
        try {
            this.connection = await connect({ servers: natsUrl });
            this.logger.log(`Connected to NATS at ${natsUrl}`);
        } catch (err) {
            this.logger.warn(`NATS not available at ${natsUrl} — running without message broker`);
            this.connection = null;
        }
    }

    async onModuleDestroy() {
        for (const sub of this.subscriptions) {
            sub.unsubscribe();
        }
        if (this.connection) {
            await this.connection.drain();
            this.logger.log('NATS connection drained');
        }
    }

    /** Publish an event to a NATS topic */
    publish(topic: string, data: Record<string, any>): void {
        if (!this.connection) return;
        try {
            const payload = JSON.stringify({ ...data, timestamp: new Date().toISOString() });
            this.connection.publish(topic, this.codec.encode(payload));
            this.logger.debug(`Published to ${topic}`);
        } catch (err) {
            this.logger.error(`Failed to publish to ${topic}: ${err}`);
        }
    }

    /** Subscribe to a NATS topic */
    subscribe(topic: string, handler: (data: any) => void): void {
        if (!this.connection) return;
        const sub = this.connection.subscribe(topic);
        this.subscriptions.push(sub);
        this.logger.log(`Subscribed to topic: ${topic}`);

        (async () => {
            for await (const msg of sub) {
                try {
                    const decoded = this.codec.decode(msg.data);
                    const data = JSON.parse(decoded);
                    handler(data);
                } catch (err) {
                    this.logger.error(`Error processing message from ${topic}: ${err}`);
                }
            }
        })();
    }

    /** Request-reply pattern */
    async request(topic: string, data: Record<string, any>, timeoutMs = 5000): Promise<any> {
        if (!this.connection) throw new Error('NATS not connected');
        const payload = JSON.stringify(data);
        const msg = await this.connection.request(topic, this.codec.encode(payload), { timeout: timeoutMs });
        return JSON.parse(this.codec.decode(msg.data));
    }
}
