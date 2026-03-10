import { Controller, Get, Post, Put, Delete, Body, Param, Query, Req, UseGuards } from '@nestjs/common';
import { WayOfWorkService } from './wayofwork.service';
import { CreateWorkflowDto, ReviewWorkflowDto, CreateWorkflowFileDto, CreateWorkflowLinkDto } from './dto/wayofwork.dto';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiBody } from '@nestjs/swagger';

@ApiTags('wayofwork')
@Controller('wayofwork')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class WayOfWorkController {
    constructor(private readonly wowService: WayOfWorkService) { }

    @Post()
    @ApiOperation({ summary: 'Create workflow (employee submits)' })
    @ApiBody({ type: CreateWorkflowDto })
    create(@Body() dto: CreateWorkflowDto, @Req() req: any) {
        return this.wowService.create(req.tenantId, req.user?.id, dto);
    }

    @Get()
    @ApiOperation({ summary: 'List all workflows (admin)' })
    findAll(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.wowService.findAll(req.tenantId, query);
    }

    @Get('approved')
    @ApiOperation({ summary: 'List approved workflows (knowledge base)' })
    findApproved(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.wowService.findApproved(req.tenantId, query);
    }

    @Get('pending')
    @ApiOperation({ summary: 'List pending workflows (admin review)' })
    findPending(@Req() req: any) {
        return this.wowService.findPending(req.tenantId);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Find workflow by ID' })
    findById(@Param('id') id: string) { return this.wowService.findById(id); }

    @Put(':id')
    @ApiOperation({ summary: 'Update workflow' })
    @ApiBody({ type: CreateWorkflowDto, required: false })
    update(@Param('id') id: string, @Body() data: Partial<CreateWorkflowDto>) { return this.wowService.update(id, data); }

    @Put(':id/review')
    @ApiOperation({ summary: 'Approve or reject workflow' })
    @ApiBody({ type: ReviewWorkflowDto })
    review(@Param('id') id: string, @Body() body: ReviewWorkflowDto, @Req() req: any) {
        return this.wowService.review(id, req.user?.id, body.decision, body.comments);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete workflow' })
    remove(@Param('id') id: string) { return this.wowService.remove(id); }

    // ── Files ──
    @Post(':id/files')
    @ApiOperation({ summary: 'Add file to workflow' })
    @ApiBody({ type: CreateWorkflowFileDto })
    addFile(@Param('id') workflowId: string, @Body() dto: CreateWorkflowFileDto, @Req() req: any) {
        return this.wowService.addFile(req.tenantId, workflowId, { ...dto, uploadedBy: req.user?.id });
    }

    @Get(':id/files')
    @ApiOperation({ summary: 'List workflow files' })
    findFiles(@Param('id') workflowId: string) { return this.wowService.findFilesByWorkflow(workflowId); }

    // ── Links ──
    @Post(':id/links')
    @ApiOperation({ summary: 'Add video/reference link to workflow' })
    @ApiBody({ type: CreateWorkflowLinkDto })
    addLink(@Param('id') workflowId: string, @Body() dto: CreateWorkflowLinkDto, @Req() req: any) {
        return this.wowService.addLink(req.tenantId, workflowId, dto);
    }

    @Get(':id/links')
    @ApiOperation({ summary: 'List workflow links' })
    findLinks(@Param('id') workflowId: string) { return this.wowService.findLinksByWorkflow(workflowId); }

    // ── Reviews ──
    @Get(':id/reviews')
    @ApiOperation({ summary: 'List workflow reviews history' })
    findReviews(@Param('id') workflowId: string) { return this.wowService.findReviewsByWorkflow(workflowId); }
}
