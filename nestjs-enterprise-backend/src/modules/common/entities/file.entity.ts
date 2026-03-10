import { Entity, Column, Index } from 'typeorm';
import { BaseEntity } from '../../../database/entities/base.entity';

@Entity({ name: 'files', schema: 'common' })
@Index(['tenantId'])
@Index(['entityType', 'entityId'])
export class FileEntity extends BaseEntity {
    @Column({ type: 'uuid', nullable: true })
    tenantId: string;

    @Column({ type: 'varchar', length: 255 })
    fileName: string;

    @Column({ type: 'varchar', length: 500 })
    fileUrl: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    mimeType: string;

    @Column({ type: 'bigint', default: 0 })
    fileSize: number;

    @Column({ type: 'varchar', length: 100, nullable: true })
    entityType: string; // lead, deal, project, workflow

    @Column({ type: 'uuid', nullable: true })
    entityId: string;

    @Column({ type: 'uuid', nullable: true })
    uploadedBy: string;
}
