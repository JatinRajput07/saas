import { IsString, IsOptional, IsUUID, IsDateString, IsEnum, IsNumber, IsArray } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProjectCategoryDto {
    @ApiProperty({ example: 'Mobile Apps' })
    @IsString()
    name: string;

    @ApiPropertyOptional({ example: 'Mobile applications built for iOS/Android' })
    @IsOptional()
    @IsString()
    description?: string;
}

export class CreateProjectClientDto {
    @ApiProperty({ example: 'Acme Corp' })
    @IsString()
    name: string;

    @ApiPropertyOptional({ example: 'Fintech industry leader' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ example: 'https://cdn.example.com/logo.png' })
    @IsOptional()
    @IsString()
    logoUrl?: string;

    @ApiPropertyOptional({ example: 'https://acme.com' })
    @IsOptional()
    @IsString()
    website?: string;
}

export class CreateProjectDto {
    @ApiProperty({ example: 'Acme Mobile App' })
    @IsString()
    title: string;

    @ApiPropertyOptional({ example: 'A highly scalable mobile app in React Native.' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ example: 'uuid-of-category' })
    @IsOptional()
    @IsUUID()
    categoryId?: string;

    @ApiPropertyOptional({ example: 'uuid-of-client' })
    @IsOptional()
    @IsUUID()
    clientId?: string;

    @ApiPropertyOptional({ example: ['React Native', 'Node.js', 'PostgreSQL'] })
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    technologiesUsed?: string[];

    @ApiPropertyOptional({ enum: ['planning', 'in_progress', 'on_hold', 'completed', 'cancelled'], default: 'planning' })
    @IsOptional()
    @IsEnum(['planning', 'in_progress', 'on_hold', 'completed', 'cancelled'])
    status?: string;

    @ApiPropertyOptional({ enum: ['low', 'medium', 'high', 'critical'], default: 'medium' })
    @IsOptional()
    @IsEnum(['low', 'medium', 'high', 'critical'])
    priority?: string;

    @ApiPropertyOptional({ example: '2026-01-01' })
    @IsOptional()
    @IsDateString()
    startDate?: Date;

    @ApiPropertyOptional({ example: '2026-12-31' })
    @IsOptional()
    @IsDateString()
    endDate?: Date;

    @ApiPropertyOptional({ example: 100000.00 })
    @IsOptional()
    @IsNumber()
    budget?: number;

    @ApiPropertyOptional({ example: 'USD' })
    @IsOptional()
    @IsString()
    currency?: string;

    @ApiPropertyOptional({ example: 'uuid-of-user', description: 'Project Manager ID' })
    @IsOptional()
    @IsUUID()
    projectManagerId?: string;

    @ApiPropertyOptional({ example: 45, description: 'Percentage completion' })
    @IsOptional()
    @IsNumber()
    completionPercentage?: number;

    @ApiPropertyOptional({ example: 'https://github.com/acme/mobile' })
    @IsOptional()
    @IsString()
    repositoryUrl?: string;

    @ApiPropertyOptional({ example: 'https://app.acme.com' })
    @IsOptional()
    @IsString()
    liveUrl?: string;
}
