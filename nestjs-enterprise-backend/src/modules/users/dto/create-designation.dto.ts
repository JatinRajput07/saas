import { IsString, IsOptional, MaxLength, IsUUID, IsInt, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateDesignationDto {
    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    tenantId?: string;

    @ApiProperty({ example: 'Senior Developer' })
    @IsString()
    @MaxLength(200)
    name: string;

    @ApiPropertyOptional({ example: 2, description: '0=junior, 1=mid, 2=senior, 3=lead, 4=manager' })
    @IsOptional()
    @IsInt()
    @Min(0)
    level?: number;

    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    departmentId?: string;
}
