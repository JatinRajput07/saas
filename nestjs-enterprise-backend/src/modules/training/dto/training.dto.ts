import { IsString, IsOptional, IsUUID, IsNumber, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class AssignTrainingDto {
    @ApiProperty({ example: 'uuid-of-workflow' })
    @IsUUID()
    workflowId: string;

    @ApiProperty({ example: 'uuid-of-user-to-assign' })
    @IsUUID()
    userId: string;
}

export class CreateQuestionDto {
    @ApiProperty({ example: 'What is the minimum free space required?' })
    @IsString()
    questionText: string;

    @ApiProperty({ example: ['10%', '20%', '30%', '40%'] })
    @IsArray()
    @IsString({ each: true })
    options: string[];

    @ApiProperty({ example: '20%' })
    @IsString()
    correctAnswer: string;
}

export class CreateTestDto {
    @ApiProperty({ example: 'uuid-of-workflow' })
    @IsUUID()
    workflowId: string;

    @ApiProperty({ example: 80, description: 'Passing score percentage' })
    @IsNumber()
    passingScore: number;

    @ApiProperty({ type: [CreateQuestionDto] })
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => CreateQuestionDto)
    questions: CreateQuestionDto[];
}

export class SubmitAnswerDto {
    @ApiProperty({ example: 'uuid-of-question' })
    @IsUUID()
    questionId: string;

    @ApiProperty({ example: 1, description: 'Index of the selected option inside the options array' })
    @IsNumber()
    selectedOptionIndex: number;
}

export class SubmitTestDto {
    @ApiProperty({ example: 'uuid-of-assignment' })
    @IsUUID()
    assignmentId: string;

    @ApiProperty({ type: [SubmitAnswerDto] })
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => SubmitAnswerDto)
    answers: SubmitAnswerDto[];
}
