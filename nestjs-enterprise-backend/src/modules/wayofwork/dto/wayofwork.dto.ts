import { IsString, IsOptional, IsUUID, IsNumber, IsArray, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateWorkflowDto {
    @ApiProperty({ example: 'SOP: Server Maintenance', description: 'Title of the workflow' })
    @IsString()
    @MaxLength(255)
    title: string;

    @ApiPropertyOptional({ example: 'uuid-of-department', description: 'Associated Department' })
    @IsOptional()
    @IsUUID()
    departmentId?: string;

    @ApiPropertyOptional({ example: 'This outlines the weekly server checks.', description: 'Description' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ example: 'Ensure all backup logs are clear and DB has > 20% free space.' })
    @IsOptional()
    @IsString()
    responsibilities?: string;

    @ApiPropertyOptional({ example: ['AWS Console', 'Datadog', 'PgAdmin'], description: 'Tools used for this workflow' })
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    toolsUsed?: string[];

    @ApiPropertyOptional({ example: 'Weekly', description: 'How often' })
    @IsOptional()
    @IsString()
    frequency?: string;

    @ApiPropertyOptional({ example: 50.0, description: 'Value percentage (0-100)' })
    @IsOptional()
    @IsNumber()
    valuePercentage?: number;
}

export class ReviewWorkflowDto {
    @ApiProperty({ example: 'approved', description: 'Decision: approved, rejected, revision_requested' })
    @IsString()
    decision: string;

    @ApiPropertyOptional({ example: 'Looks great! Approved for the knowledge base.', description: 'Review notes' })
    @IsOptional()
    @IsString()
    comments?: string;
}

export class CreateWorkflowFileDto {
    @ApiProperty({ example: 'server-diagram.png' })
    @IsString()
    fileName: string;

    @ApiProperty({ example: 'https://cdn.example.com/files/server-diagram.png' })
    @IsString()
    fileUrl: string;

    @ApiPropertyOptional({ example: 'image/png' })
    @IsOptional()
    @IsString()
    fileType?: string;

    @ApiPropertyOptional({ example: 204800, description: 'Size in bytes' })
    @IsOptional()
    @IsNumber()
    fileSize?: number;
}

export class CreateWorkflowLinkDto {
    @ApiProperty({ example: 'AWS Walkthrough Demo' })
    @IsString()
    title: string;

    @ApiProperty({ example: 'https://youtube.com/watch?v=123' })
    @IsString()
    url: string;

    @ApiPropertyOptional({ example: 'video', description: 'Type of link (video, document, reference)' })
    @IsOptional()
    @IsString()
    type?: string;
}
