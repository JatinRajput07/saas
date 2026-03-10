import { Controller, Get, Post, Put, Delete, Body, Param, Query, Req, UseGuards } from '@nestjs/common';
import { PortfolioService } from './portfolio.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { CreateProjectCategoryDto, CreateProjectClientDto } from './dto/portfolio.dto';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiBody } from '@nestjs/swagger';

@ApiTags('portfolio')
@Controller('portfolio')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class PortfolioController {
    constructor(private readonly portfolioService: PortfolioService) { }

    // ── Projects ──
    @Post('projects')
    @ApiOperation({ summary: 'Create project' })
    @ApiBody({ type: CreateProjectDto })
    createProject(@Body() dto: CreateProjectDto, @Req() req: any) {
        return this.portfolioService.createProject(req.tenantId, dto);
    }

    @Get('projects')
    @ApiOperation({ summary: 'List projects' })
    findAllProjects(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.portfolioService.findAllProjects(req.tenantId, query);
    }

    @Get('projects/:id')
    @ApiOperation({ summary: 'Find project by ID' })
    findProjectById(@Param('id') id: string) { return this.portfolioService.findProjectById(id); }

    @Put('projects/:id')
    @ApiOperation({ summary: 'Update project' })
    @ApiBody({ type: CreateProjectDto, required: false })
    updateProject(@Param('id') id: string, @Body() data: Partial<CreateProjectDto>) {
        return this.portfolioService.updateProject(id, data as any);
    }

    @Delete('projects/:id')
    @ApiOperation({ summary: 'Delete project' })
    removeProject(@Param('id') id: string) { return this.portfolioService.removeProject(id); }

    // ── Categories ──
    @Post('categories')
    @ApiOperation({ summary: 'Create project category' })
    @ApiBody({ type: CreateProjectCategoryDto })
    createCategory(@Body() dto: CreateProjectCategoryDto, @Req() req: any) {
        return this.portfolioService.createCategory(req.tenantId, dto);
    }

    @Get('categories')
    @ApiOperation({ summary: 'List project categories' })
    findAllCategories(@Req() req: any) {
        return this.portfolioService.findAllCategories(req.tenantId);
    }

    @Put('categories/:id')
    @ApiOperation({ summary: 'Update category' })
    @ApiBody({ type: CreateProjectCategoryDto, required: false })
    updateCategory(@Param('id') id: string, @Body() data: Partial<CreateProjectCategoryDto>) {
        return this.portfolioService.updateCategory(id, data);
    }

    @Delete('categories/:id')
    @ApiOperation({ summary: 'Delete category' })
    removeCategory(@Param('id') id: string) { return this.portfolioService.removeCategory(id); }

    // ── Clients ──
    @Post('clients')
    @ApiOperation({ summary: 'Create project client' })
    @ApiBody({ type: CreateProjectClientDto })
    createClient(@Body() dto: CreateProjectClientDto, @Req() req: any) {
        return this.portfolioService.createClient(req.tenantId, dto);
    }

    @Get('clients')
    @ApiOperation({ summary: 'List project clients' })
    findAllClients(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.portfolioService.findAllClients(req.tenantId, query);
    }

    @Get('clients/:id')
    @ApiOperation({ summary: 'Find client by ID' })
    findClientById(@Param('id') id: string) { return this.portfolioService.findClientById(id); }

    @Put('clients/:id')
    @ApiOperation({ summary: 'Update client' })
    @ApiBody({ type: CreateProjectClientDto, required: false })
    updateClient(@Param('id') id: string, @Body() data: Partial<CreateProjectClientDto>) {
        return this.portfolioService.updateClient(id, data);
    }

    @Delete('clients/:id')
    @ApiOperation({ summary: 'Delete client' })
    removeClient(@Param('id') id: string) { return this.portfolioService.removeClient(id); }

    // ── Files ──
    @Post('projects/:projectId/files')
    @ApiOperation({ summary: 'Add file to project' })
    @ApiBody({ schema: { type: 'object', properties: { fileName: { type: 'string' }, fileUrl: { type: 'string' }, fileType: { type: 'string' } } } })
    addFile(@Param('projectId') projectId: string, @Body() dto: any, @Req() req: any) {
        return this.portfolioService.addFile(req.tenantId, projectId, { ...dto, uploadedByUserId: req.user?.id });
    }

    @Get('projects/:projectId/files')
    @ApiOperation({ summary: 'List project files' })
    findFiles(@Param('projectId') projectId: string) {
        return this.portfolioService.findFilesByProject(projectId);
    }

    @Delete('files/:id')
    @ApiOperation({ summary: 'Remove file from project' })
    removeFile(@Param('id') id: string) { return this.portfolioService.removeFile(id); }
}
