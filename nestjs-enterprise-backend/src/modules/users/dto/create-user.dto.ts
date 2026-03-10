import { IsString, IsEmail, IsOptional, MaxLength, IsUUID, IsEnum, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { UserStatus } from '../entities/user.entity';

export class CreateUserDto {
    @ApiProperty({ example: 'Jatin Sharma' })
    @IsString()
    @MaxLength(255)
    name: string;

    @ApiProperty({ example: 'jatin@company.com' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'StrongP@ss123' })
    @IsString()
    @MinLength(6)
    password: string;

    @ApiPropertyOptional({ example: '+91-9876543210' })
    @IsOptional()
    @IsString()
    phone?: string;

    @ApiPropertyOptional({ enum: UserStatus, default: UserStatus.ACTIVE })
    @IsOptional()
    @IsEnum(UserStatus)
    status?: UserStatus;

    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    tenantId?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    departmentId?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    designationId?: string;

    @ApiPropertyOptional({ description: 'Manager user ID for reporting hierarchy' })
    @IsOptional()
    @IsUUID()
    managerId?: string;
}
