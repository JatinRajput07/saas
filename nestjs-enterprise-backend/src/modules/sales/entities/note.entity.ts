import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'notes', schema: 'sales' })
@Index(['tenantId'])
export class Note extends BaseEntity {
    @Column({ type: 'uuid' })
    tenantId: string;

    @Column({ type: 'text' })
    content: string;

    @Column({ type: 'uuid', nullable: true })
    leadId: string;

    @Column({ type: 'uuid', nullable: true })
    dealId: string;

    @Column({ type: 'uuid', nullable: true })
    contactId: string;

    @Column({ type: 'uuid', nullable: true })
    companyId: string;

    @Column({ type: 'uuid' })
    createdByUserId: string;
}
