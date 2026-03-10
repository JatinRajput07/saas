import { IsString, IsOptional, IsUUID, IsDateString, IsEnum, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum ActivityType {
    CALL = 'call',
    EMAIL = 'email',
    MEETING = 'meeting',
    NOTE = 'note',
    TASK = 'task',
    FOLLOW_UP = 'follow_up',
    DEMO = 'demo',
    OTHER = 'other',
}

export enum ActivityStatus {
    PENDING = 'pending',
    COMPLETED = 'completed',
    CANCELLED = 'cancelled',
}

export class CreateSalesActivityDto {
    @ApiProperty({ enum: ActivityType, example: ActivityType.MEETING, description: 'Type of activity' })
    @IsEnum(ActivityType)
    type: ActivityType;

    @ApiProperty({ example: 'Product Demo with CTO', description: 'Subject or title of activity' })
    @IsString()
    @MaxLength(255)
    subject: string;

    @ApiPropertyOptional({ example: 'Discussed pricing and feature roadmap.', description: 'Detailed notes' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ example: '2026-05-15T10:00:00Z', description: 'When the activity is scheduled to occur' })
    @IsOptional()
    @IsDateString()
    scheduledAt?: Date;

    @ApiPropertyOptional({ enum: ActivityStatus, default: ActivityStatus.PENDING })
    @IsOptional()
    @IsEnum(ActivityStatus)
    status?: ActivityStatus;

    @ApiPropertyOptional({ example: 'uuid-of-lead', description: 'Related lead ID' })
    @IsOptional()
    @IsUUID()
    leadId?: string;

    @ApiPropertyOptional({ example: 'uuid-of-deal', description: 'Related deal ID' })
    @IsOptional()
    @IsUUID()
    dealId?: string;

    @ApiPropertyOptional({ example: 'uuid-of-contact', description: 'Related contact ID' })
    @IsOptional()
    @IsUUID()
    contactId?: string;

    @ApiPropertyOptional({ example: 'uuid-of-user', description: 'User assigned to complete this activity' })
    @IsOptional()
    @IsUUID()
    assignedToUserId?: string;
}
