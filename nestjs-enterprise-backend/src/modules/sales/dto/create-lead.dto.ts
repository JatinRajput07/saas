import { IsString, IsOptional, IsUUID, IsEnum, IsNumber, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { LeadType } from '../entities/lead.entity';

export class CreateLeadDto {
    @ApiProperty({ example: 'John Doe' })
    @IsString()
    @MaxLength(200)
    name: string;

    @ApiPropertyOptional({ example: '+91-9876543210' })
    @IsOptional()
    @IsString()
    phone?: string;

    @ApiPropertyOptional({ example: 'website' })
    @IsOptional()
    @IsString()
    source?: string;

    @ApiPropertyOptional({ enum: LeadType, default: LeadType.INBOUND })
    @IsOptional()
    @IsEnum(LeadType)
    type?: LeadType;

    @ApiPropertyOptional({ example: 'john@acme.com' })
    @IsOptional()
    @IsString()
    email?: string;

    @ApiPropertyOptional({ example: 'Acme Corp' })
    @IsOptional()
    @IsString()
    companyName?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    designation?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    estimatedValue?: number;

    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    stageId?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    assignedToUserId?: string;

    @ApiPropertyOptional({ enum: ['low', 'medium', 'high', 'critical'] })
    @IsOptional()
    @IsString()
    priority?: string;
}

export class CreateQuickLeadDto {
    @ApiProperty({ example: 'John Doe' })
    @IsString()
    @MaxLength(200)
    name: string;

    @ApiProperty({ example: '+91-9876543210' })
    @IsString()
    phone: string;

    @ApiPropertyOptional({ example: 'website' })
    @IsOptional()
    @IsString()
    source?: string;
}
