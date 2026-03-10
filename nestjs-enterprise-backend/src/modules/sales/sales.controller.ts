import { Controller, Get, Post, Put, Delete, Body, Param, Query, Req, UseGuards } from '@nestjs/common';
import { SalesService } from './sales.service';
import { CreateLeadDto, CreateQuickLeadDto } from './dto/create-lead.dto';
import { CreateDealDto } from './dto/create-deal.dto';
import { CreateCompanyDto } from './dto/create-company.dto';
import { CreateContactDto } from './dto/create-contact.dto';
import { CreateSalesActivityDto } from './dto/create-sales-activity.dto';
import { CreateTaskDto } from './dto/create-task.dto';
import { CreateNoteDto, CreateStageDto } from './dto/create-misc.dto';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiBody } from '@nestjs/swagger';

@ApiTags('sales')
@Controller('sales')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class SalesController {
    constructor(private readonly salesService: SalesService) { }

    // ── Companies ──
    @Post('companies')
    @ApiOperation({ summary: 'Create company' })
    @ApiBody({ type: CreateCompanyDto })
    createCompany(@Body() dto: CreateCompanyDto, @Req() req: any) {
        return this.salesService.createCompany(req.tenantId, dto);
    }

    @Get('companies')
    @ApiOperation({ summary: 'List companies' })
    findAllCompanies(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.salesService.findAllCompanies(req.tenantId, query);
    }

    @Get('companies/:id')
    @ApiOperation({ summary: 'Find company by ID' })
    findCompanyById(@Param('id') id: string) { return this.salesService.findCompanyById(id); }

    @Put('companies/:id')
    @ApiOperation({ summary: 'Update company' })
    @ApiBody({ type: CreateCompanyDto, required: false })
    updateCompany(@Param('id') id: string, @Body() data: Partial<CreateCompanyDto>) {
        return this.salesService.updateCompany(id, data as any);
    }

    @Delete('companies/:id')
    @ApiOperation({ summary: 'Delete company' })
    removeCompany(@Param('id') id: string) { return this.salesService.removeCompany(id); }

    // ── Contacts ──
    @Post('contacts')
    @ApiOperation({ summary: 'Create contact' })
    @ApiBody({ type: CreateContactDto })
    createContact(@Body() dto: CreateContactDto, @Req() req: any) {
        return this.salesService.createContact(req.tenantId, dto);
    }

    @Get('contacts')
    @ApiOperation({ summary: 'List contacts' })
    findAllContacts(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.salesService.findAllContacts(req.tenantId, query);
    }

    @Get('contacts/:id')
    @ApiOperation({ summary: 'Find contact by ID' })
    findContactById(@Param('id') id: string) { return this.salesService.findContactById(id); }

    @Put('contacts/:id')
    @ApiOperation({ summary: 'Update contact' })
    @ApiBody({ type: CreateContactDto, required: false })
    updateContact(@Param('id') id: string, @Body() data: Partial<CreateContactDto>) {
        return this.salesService.updateContact(id, data);
    }

    @Delete('contacts/:id')
    @ApiOperation({ summary: 'Delete contact' })
    removeContact(@Param('id') id: string) { return this.salesService.removeContact(id); }

    // ── Leads ──
    @Post('leads')
    @ApiOperation({ summary: 'Create lead' })
    @ApiBody({ type: CreateLeadDto })
    createLead(@Body() dto: CreateLeadDto, @Req() req: any) {
        return this.salesService.createLead(req.tenantId, dto);
    }

    @Post('leads/quick')
    @ApiOperation({ summary: 'Create quick lead (name + phone + source only)' })
    @ApiBody({ type: CreateQuickLeadDto })
    createQuickLead(@Body() dto: CreateQuickLeadDto, @Req() req: any) {
        return this.salesService.createQuickLead(req.tenantId, dto);
    }

    @Put('leads/:id/convert')
    @ApiOperation({ summary: 'Convert quick lead to full lead' })
    @ApiBody({ type: CreateLeadDto })
    convertQuickLead(@Param('id') id: string, @Body() dto: CreateLeadDto) {
        return this.salesService.convertQuickLead(id, dto);
    }

    @Get('leads')
    @ApiOperation({ summary: 'List leads' })
    findAllLeads(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.salesService.findAllLeads(req.tenantId, query);
    }

    @Get('leads/:id')
    @ApiOperation({ summary: 'Find lead by ID' })
    findLeadById(@Param('id') id: string) { return this.salesService.findLeadById(id); }

    @Put('leads/:id')
    @ApiOperation({ summary: 'Update lead' })
    @ApiBody({ type: CreateLeadDto, required: false })
    updateLead(@Param('id') id: string, @Body() data: Partial<CreateLeadDto>) {
        return this.salesService.updateLead(id, data as any);
    }

    @Put('leads/:id/stage')
    @ApiOperation({ summary: 'Change lead stage' })
    @ApiBody({ schema: { type: 'object', properties: { stageId: { type: 'string', format: 'uuid' }, notes: { type: 'string' } } } })
    changeLeadStage(@Param('id') id: string, @Body() body: { stageId: string; notes?: string }, @Req() req: any) {
        return this.salesService.changeLeadStage(id, body.stageId, req.user?.id, body.notes);
    }

    @Delete('leads/:id')
    @ApiOperation({ summary: 'Delete lead' })
    removeLead(@Param('id') id: string) { return this.salesService.removeLead(id); }

    // ── Lead Stages ──
    @Post('lead-stages')
    @ApiOperation({ summary: 'Create lead stage' })
    @ApiBody({ type: CreateStageDto })
    createLeadStage(@Body() dto: CreateStageDto, @Req() req: any) {
        return this.salesService.createLeadStage(req.tenantId, dto);
    }

    @Get('lead-stages')
    @ApiOperation({ summary: 'List lead stages' })
    findAllLeadStages(@Req() req: any) {
        return this.salesService.findAllLeadStages(req.tenantId);
    }

    // ── Deals ──
    @Post('deals')
    @ApiOperation({ summary: 'Create deal' })
    @ApiBody({ type: CreateDealDto })
    createDeal(@Body() dto: CreateDealDto, @Req() req: any) {
        return this.salesService.createDeal(req.tenantId, dto as any);
    }

    @Get('deals')
    @ApiOperation({ summary: 'List deals' })
    findAllDeals(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.salesService.findAllDeals(req.tenantId, query);
    }

    @Get('deals/:id')
    @ApiOperation({ summary: 'Find deal by ID' })
    findDealById(@Param('id') id: string) { return this.salesService.findDealById(id); }

    @Put('deals/:id')
    @ApiOperation({ summary: 'Update deal' })
    @ApiBody({ type: CreateDealDto, required: false })
    updateDeal(@Param('id') id: string, @Body() data: Partial<CreateDealDto>) {
        return this.salesService.updateDeal(id, data as any);
    }

    @Put('deals/:id/stage')
    @ApiOperation({ summary: 'Change deal stage' })
    @ApiBody({ schema: { type: 'object', properties: { stageId: { type: 'string', format: 'uuid' }, notes: { type: 'string' } } } })
    changeDealStage(@Param('id') id: string, @Body() body: { stageId: string; notes?: string }, @Req() req: any) {
        return this.salesService.changeDealStage(id, body.stageId, req.user?.id, body.notes);
    }

    @Delete('deals/:id')
    @ApiOperation({ summary: 'Delete deal' })
    removeDeal(@Param('id') id: string) { return this.salesService.removeDeal(id); }

    // ── Deal Stages ──
    @Post('deal-stages')
    @ApiOperation({ summary: 'Create deal stage' })
    @ApiBody({ type: CreateStageDto })
    createDealStage(@Body() dto: CreateStageDto, @Req() req: any) {
        return this.salesService.createDealStage(req.tenantId, dto);
    }

    @Get('deal-stages')
    @ApiOperation({ summary: 'List deal stages' })
    findAllDealStages(@Req() req: any) {
        return this.salesService.findAllDealStages(req.tenantId);
    }

    // ── Activities ──
    @Post('activities')
    @ApiOperation({ summary: 'Create sales activity' })
    @ApiBody({ type: CreateSalesActivityDto })
    createActivity(@Body() dto: CreateSalesActivityDto, @Req() req: any) {
        return this.salesService.createActivity(req.tenantId, { ...dto, createdByUserId: req.user?.id });
    }

    @Get('activities')
    @ApiOperation({ summary: 'List activities' })
    findAllActivities(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.salesService.findAllActivities(req.tenantId, query);
    }

    // ── Tasks ──
    @Post('tasks')
    @ApiOperation({ summary: 'Create task' })
    @ApiBody({ type: CreateTaskDto })
    createTask(@Body() dto: CreateTaskDto, @Req() req: any) {
        return this.salesService.createTask(req.tenantId, { ...dto, createdByUserId: req.user?.id });
    }

    @Get('tasks')
    @ApiOperation({ summary: 'List tasks' })
    findAllTasks(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.salesService.findAllTasks(req.tenantId, query);
    }

    @Get('tasks/:id')
    @ApiOperation({ summary: 'Find task by ID' })
    findTaskById(@Param('id') id: string) { return this.salesService.findTaskById(id); }

    @Put('tasks/:id')
    @ApiOperation({ summary: 'Update task' })
    @ApiBody({ type: CreateTaskDto, required: false })
    updateTask(@Param('id') id: string, @Body() data: Partial<CreateTaskDto>) {
        return this.salesService.updateTask(id, data);
    }

    // ── Notes ──
    @Post('notes')
    @ApiOperation({ summary: 'Create note' })
    @ApiBody({ type: CreateNoteDto })
    createNote(@Body() dto: CreateNoteDto, @Req() req: any) {
        return this.salesService.createNote(req.tenantId, { ...dto, createdByUserId: req.user?.id });
    }

    @Get('notes')
    @ApiOperation({ summary: 'List notes' })
    findAllNotes(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.salesService.findAllNotes(req.tenantId, query);
    }
}
