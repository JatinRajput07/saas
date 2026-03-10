import { IsString, IsOptional, IsUUID, IsNumber, IsDateString, MaxLength, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum DealStatus {
    OPEN = 'open',
    WON = 'won',
    LOST = 'lost',
}

export class CreateDealDto {
    @ApiProperty({ example: 'Acme Q4 Enterprise License', description: 'Title of the deal' })
    @IsString()
    @MaxLength(255)
    title: string;

    @ApiPropertyOptional({ example: 'Enterprise software license for 100 seats', description: 'Deal scope' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiProperty({ example: 125000.5, description: 'Expected monetary value of the deal' })
    @IsNumber()
    value: number;

    @ApiPropertyOptional({ example: 'USD', description: 'Currency code', default: 'USD' })
    @IsOptional()
    @IsString()
    @MaxLength(10)
    currency?: string;

    @ApiPropertyOptional({ example: 'uuid-of-stage', description: 'Initial pipeline stage ID' })
    @IsOptional()
    @IsUUID()
    stageId?: string;

    @ApiPropertyOptional({ example: '2026-12-31', description: 'Expected close date' })
    @IsOptional()
    @IsDateString()
    expectedCloseDate?: Date;

    @ApiPropertyOptional({ example: 'uuid-of-company', description: 'Associated company ID' })
    @IsOptional()
    @IsUUID()
    companyId?: string;

    @ApiPropertyOptional({ example: 'uuid-of-contact', description: 'Primary contact ID' })
    @IsOptional()
    @IsUUID()
    contactId?: string;

    @ApiPropertyOptional({ example: 'uuid-of-lead', description: 'Converted from lead ID' })
    @IsOptional()
    @IsUUID()
    leadId?: string;

    @ApiPropertyOptional({ example: 'uuid-of-user', description: 'Sales rep assigned to the deal' })
    @IsOptional()
    @IsUUID()
    assignedToUserId?: string;

    @ApiPropertyOptional({ enum: DealStatus, default: DealStatus.OPEN })
    @IsOptional()
    @IsEnum(DealStatus)
    status?: DealStatus;
}
