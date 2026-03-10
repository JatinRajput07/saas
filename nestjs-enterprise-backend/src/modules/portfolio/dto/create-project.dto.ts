import { IsString, IsOptional, IsUUID, MaxLength, IsNumber, IsArray, IsDateString, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProjectDto {
    @ApiProperty({ example: 'E-Commerce Platform' })
    @IsString()
    @MaxLength(255)
    name: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    categoryId?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    clientId?: string;

    @ApiPropertyOptional({ enum: ['planning', 'in_progress', 'on_hold', 'completed', 'cancelled'] })
    @IsOptional()
    @IsString()
    status?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsDateString()
    startDate?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsDateString()
    endDate?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsNumber()
    budget?: number;

    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    projectManagerId?: string;

    @ApiPropertyOptional({ example: ['React', 'Node.js', 'PostgreSQL'] })
    @IsOptional()
    @IsArray()
    technologies?: string[];
}
