import { IsString, IsOptional, MaxLength, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTenantDto {
    @ApiProperty({ example: 'Acme Corporation' })
    @IsString()
    @MaxLength(255)
    name: string;

    @ApiProperty({ example: 'acme-corp', description: 'Unique slug identifier (lowercase, hyphens)' })
    @IsString()
    @MaxLength(100)
    @Matches(/^[a-z0-9-]+$/, { message: 'Slug must be lowercase with hyphens only' })
    slug: string;

    @ApiPropertyOptional({ example: 'contact@acme.com' })
    @IsOptional()
    @IsString()
    email?: string;

    @ApiPropertyOptional({ example: '+91-9876543210' })
    @IsOptional()
    @IsString()
    phone?: string;
}
