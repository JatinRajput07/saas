/**
 * CQRS Module — Command Query Responsibility Segregation
 *
 * This module re-exports @nestjs/cqrs and provides base classes
 * for implementing CQRS patterns in domain modules.
 */
import { Module } from '@nestjs/common';
import { CqrsModule as NestCqrsModule } from '@nestjs/cqrs';

@Module({
    imports: [NestCqrsModule],
    exports: [NestCqrsModule],
})
export class CqrsConfigModule { }
