import { Injectable, Logger } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

export interface DomainEvent {
    eventName: string;
    payload: Record<string, any>;
    userId?: string;
    tenantId?: string;
    timestamp: Date;
    traceId?: string;
}

/**
 * Central event publisher — all domain events flow through here.
 * Events are emitted locally via EventEmitter2 and can also be
 * forwarded to NATS/Kafka for cross-service communication.
 */
@Injectable()
export class EventPublisher {
    private readonly logger = new Logger(EventPublisher.name);

    constructor(private readonly eventEmitter: EventEmitter2) { }

    publish(event: DomainEvent): void {
        this.logger.log(`Publishing event: ${event.eventName}`);
        this.eventEmitter.emit(event.eventName, event);

        // Also emit to a global 'domain.event' channel for audit/activity logging
        this.eventEmitter.emit('domain.event', event);
    }

    publishAsync(event: DomainEvent): Promise<any[]> {
        this.logger.log(`Publishing async event: ${event.eventName}`);
        this.eventEmitter.emit('domain.event', event);
        return this.eventEmitter.emitAsync(event.eventName, event);
    }
}
