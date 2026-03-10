import { IsString, IsOptional, IsUUID, IsDateString, IsEnum, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum TaskStatus {
    TODO = 'todo',
    IN_PROGRESS = 'in_progress',
    DONE = 'done',
    CANCELLED = 'cancelled',
}

export enum TaskPriority {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high',
    URGENT = 'urgent',
}

export class CreateTaskDto {
    @ApiProperty({ example: 'Send follow-up email to Acme', description: 'Title of the task' })
    @IsString()
    @MaxLength(255)
    title: string;

    @ApiPropertyOptional({ example: 'Include the new PDF pricing guide.', description: 'Task description' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ enum: TaskStatus, default: TaskStatus.TODO })
    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;

    @ApiPropertyOptional({ enum: TaskPriority, default: TaskPriority.MEDIUM })
    @IsOptional()
    @IsEnum(TaskPriority)
    priority?: TaskPriority;

    @ApiPropertyOptional({ example: '2026-05-15T18:00:00Z', description: 'Task deadline' })
    @IsOptional()
    @IsDateString()
    dueDate?: Date;

    @ApiPropertyOptional({ example: 'uuid-of-user', description: 'Assign a user to the task' })
    @IsOptional()
    @IsUUID()
    assignedToUserId?: string;

    @ApiPropertyOptional({ example: 'uuid-of-lead', description: 'Linked lead' })
    @IsOptional()
    @IsUUID()
    leadId?: string;

    @ApiPropertyOptional({ example: 'uuid-of-deal', description: 'Linked deal' })
    @IsOptional()
    @IsUUID()
    dealId?: string;
}
