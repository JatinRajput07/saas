import { IsString, IsOptional, IsEmail, MaxLength, IsNumber, IsUrl } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCompanyDto {
    @ApiProperty({ example: 'Acme Corp', description: 'Name of the company' })
    @IsString()
    @MaxLength(255)
    name: string;

    @ApiPropertyOptional({ example: 'Technology', description: 'Industry of the company' })
    @IsOptional()
    @IsString()
    @MaxLength(200)
    industry?: string;

    @ApiPropertyOptional({ example: 'https://acme.com', description: 'Company website URL' })
    @IsOptional()
    @IsUrl()
    @MaxLength(300)
    website?: string;

    @ApiPropertyOptional({ example: 'contact@acme.com', description: 'General contact email' })
    @IsOptional()
    @IsEmail()
    email?: string;

    @ApiPropertyOptional({ example: '+1-800-555-0199', description: 'General contact phone' })
    @IsOptional()
    @IsString()
    @MaxLength(20)
    phone?: string;

    @ApiPropertyOptional({ example: '123 Tech Lane', description: 'Company address' })
    @IsOptional()
    @IsString()
    address?: string;

    @ApiPropertyOptional({ example: 'San Francisco', description: 'City' })
    @IsOptional()
    @IsString()
    @MaxLength(100)
    city?: string;

    @ApiPropertyOptional({ example: 'CA', description: 'State' })
    @IsOptional()
    @IsString()
    @MaxLength(100)
    state?: string;

    @ApiPropertyOptional({ example: 'United States', description: 'Country' })
    @IsOptional()
    @IsString()
    @MaxLength(100)
    country?: string;

    @ApiPropertyOptional({ example: 150, description: 'Number of employees' })
    @IsOptional()
    @IsNumber()
    employeeCount?: number;

    @ApiPropertyOptional({ example: 5000000, description: 'Annual revenue in base currency' })
    @IsOptional()
    @IsNumber()
    annualRevenue?: number;

    @ApiPropertyOptional({ example: 'Leading provider of tech solutions.', description: 'Brief description' })
    @IsOptional()
    @IsString()
    description?: string;
}
