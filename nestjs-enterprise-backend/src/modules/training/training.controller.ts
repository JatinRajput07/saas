import { Controller, Get, Post, Put, Body, Param, Query, Req, UseGuards } from '@nestjs/common';
import { TrainingService } from './training.service';
import { AssignTrainingDto, CreateTestDto, CreateQuestionDto, SubmitTestDto } from './dto/training.dto';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiBody } from '@nestjs/swagger';

@ApiTags('training')
@Controller('training')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TrainingController {
    constructor(private readonly trainingService: TrainingService) { }

    @Post('assign')
    @ApiOperation({ summary: 'Assign workflow training to employee' })
    @ApiBody({ type: AssignTrainingDto })
    assign(@Body() dto: AssignTrainingDto, @Req() req: any) {
        return this.trainingService.assign(req.tenantId, req.user?.id, dto);
    }

    @Get('assignments')
    @ApiOperation({ summary: 'List all assignments (admin)' })
    findAll(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.trainingService.findAllAssignments(req.tenantId, query);
    }

    @Get('my-assignments')
    @ApiOperation({ summary: 'My assignments' })
    findMine(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.trainingService.findMyAssignments(req.user?.id, query);
    }

    @Put('assignments/:id/start')
    @ApiOperation({ summary: 'Start a training assignment' })
    start(@Param('id') id: string) { return this.trainingService.startTraining(id); }

    @Post('tests')
    @ApiOperation({ summary: 'Create test for a workflow' })
    @ApiBody({ type: CreateTestDto })
    createTest(@Body() dto: CreateTestDto, @Req() req: any) {
        return this.trainingService.createTest(req.tenantId, dto);
    }

    @Get('tests/:workflowId')
    @ApiOperation({ summary: 'Find tests by workflow ID' })
    findTests(@Param('workflowId') wfId: string) { return this.trainingService.findTestsByWorkflow(wfId); }

    @Post('questions')
    @ApiOperation({ summary: 'Create MCQ question for a test' })
    @ApiBody({ type: CreateQuestionDto })
    createQuestion(@Body() dto: CreateQuestionDto, @Req() req: any) {
        return this.trainingService.createQuestion(req.tenantId, dto);
    }

    @Get('questions/:testId')
    @ApiOperation({ summary: 'Find questions by test ID' })
    findQuestions(@Param('testId') testId: string) { return this.trainingService.findQuestionsByTest(testId); }

    @Post('submit')
    @ApiOperation({ summary: 'Submit test answers' })
    @ApiBody({ type: SubmitTestDto })
    submit(@Body() body: SubmitTestDto, @Req() req: any) {
        return this.trainingService.submitTest(req.tenantId, req.user?.id, body.assignmentId, body.answers[0] ? (body.answers as any)[0].questionId : '', body.answers as any); // Passing entire answers directly using specific service modifications
    }

    @Get('results/:assignmentId')
    @ApiOperation({ summary: 'Find results by assignment ID' })
    findResults(@Param('assignmentId') aId: string) { return this.trainingService.findResults(aId); }
}
