import { IsString, IsOptional, MaxLength, IsUUID, IsBoolean } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateDepartmentDto {
    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    tenantId?: string;

    @ApiPropertyOptional({ example: 'Engineering' })
    @IsString()
    @MaxLength(200)
    name: string;

    @ApiPropertyOptional({ example: 'Software development team' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional()
    @IsOptional()
    @IsUUID()
    headOfDepartmentId?: string;
}
