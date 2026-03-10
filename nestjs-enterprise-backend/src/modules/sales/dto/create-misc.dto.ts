import { IsString, IsOptional, IsUUID, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateNoteDto {
    @ApiProperty({ example: 'The client expressed concerns over implementation time.', description: 'Markdown or plain text content' })
    @IsString()
    content: string;

    @ApiPropertyOptional({ example: 'uuid-of-lead', description: 'Linked lead' })
    @IsOptional()
    @IsUUID()
    leadId?: string;

    @ApiPropertyOptional({ example: 'uuid-of-deal', description: 'Linked deal' })
    @IsOptional()
    @IsUUID()
    dealId?: string;

    @ApiPropertyOptional({ example: 'uuid-of-contact', description: 'Linked contact' })
    @IsOptional()
    @IsUUID()
    contactId?: string;

    @ApiPropertyOptional({ example: 'uuid-of-company', description: 'Linked company' })
    @IsOptional()
    @IsUUID()
    companyId?: string;
}

export class CreateStageDto {
    @ApiProperty({ example: 'Negotiation', description: 'Name of the pipeline stage' })
    @IsString()
    @MaxLength(100)
    name: string;

    @ApiPropertyOptional({ example: 2, description: 'Order in the pipeline (0 is first)' })
    @IsOptional()
    order?: number;

    @ApiPropertyOptional({ example: '#ff0000', description: 'Hex color for the stage UI' })
    @IsOptional()
    @IsString()
    color?: string;

    @ApiPropertyOptional({ example: 50, description: 'Probability percentage (deals only)' })
    @IsOptional()
    probability?: number;
}
