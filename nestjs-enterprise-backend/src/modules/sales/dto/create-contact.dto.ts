import { IsString, IsOptional, IsEmail, MaxLength, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateContactDto {
    @ApiProperty({ example: 'John', description: 'First name of the contact' })
    @IsString()
    @MaxLength(150)
    firstName: string;

    @ApiProperty({ example: 'Doe', description: 'Last name of the contact' })
    @IsString()
    @MaxLength(150)
    lastName: string;

    @ApiPropertyOptional({ example: 'john.doe@acme.com', description: 'Email address' })
    @IsOptional()
    @IsEmail()
    @MaxLength(255)
    email?: string;

    @ApiPropertyOptional({ example: '+1-555-0199', description: 'Phone number' })
    @IsOptional()
    @IsString()
    @MaxLength(20)
    phone?: string;

    @ApiPropertyOptional({ example: 'Chief Technology Officer', description: 'Job title / Designation' })
    @IsOptional()
    @IsString()
    @MaxLength(150)
    designation?: string;

    @ApiPropertyOptional({ example: 'uuid-of-company', description: 'Associated company ID' })
    @IsOptional()
    @IsUUID()
    companyId?: string;

    @ApiPropertyOptional({ example: 'Met at the trade show', description: 'Additional notes' })
    @IsOptional()
    @IsString()
    notes?: string;
}
