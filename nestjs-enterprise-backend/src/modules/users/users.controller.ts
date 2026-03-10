import { Controller, Get, Post, Put, Delete, Body, Param, Query, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { CreateDesignationDto } from './dto/create-designation.dto';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiBody } from '@nestjs/swagger';

@ApiTags('users')
@Controller('users')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    // ── Users ──
    @Post()
    @ApiOperation({ summary: 'Create a user' })
    @ApiBody({ type: CreateUserDto })
    create(@Body() dto: CreateUserDto, @Req() req: any) {
        if (!dto.tenantId && req.tenantId) dto.tenantId = req.tenantId;
        return this.usersService.create(dto);
    }

    @Get()
    @ApiOperation({ summary: 'List users with pagination' })
    findAll(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.usersService.findAll(req.tenantId, query);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get user by ID' })
    findOne(@Param('id') id: string) {
        return this.usersService.findOne(id);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update user' })
    @ApiBody({ type: CreateUserDto, required: false })
    update(@Param('id') id: string, @Body() data: Partial<CreateUserDto>) {
        return this.usersService.update(id, data as any);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Soft-delete user' })
    remove(@Param('id') id: string) {
        return this.usersService.remove(id);
    }

    @Get(':id/reports')
    @ApiOperation({ summary: 'Get direct reports of a user (manager hierarchy)' })
    findReports(@Param('id') managerId: string) {
        return this.usersService.findByManager(managerId);
    }

    // ── Departments ──
    @Post('departments')
    @ApiOperation({ summary: 'Create department' })
    @ApiBody({ type: CreateDepartmentDto })
    createDepartment(@Body() dto: CreateDepartmentDto, @Req() req: any) {
        if (!dto.tenantId && req.tenantId) dto.tenantId = req.tenantId;
        return this.usersService.createDepartment(dto);
    }

    @Get('departments/list')
    @ApiOperation({ summary: 'List departments with pagination' })
    findAllDepartments(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.usersService.findAllDepartments(req.tenantId, query);
    }

    @Get('departments/:id')
    @ApiOperation({ summary: 'Get department by ID' })
    findDepartment(@Param('id') id: string) {
        return this.usersService.findDepartmentById(id);
    }

    @Put('departments/:id')
    @ApiOperation({ summary: 'Update department' })
    @ApiBody({ type: CreateDepartmentDto, required: false })
    updateDepartment(@Param('id') id: string, @Body() data: Partial<CreateDepartmentDto>) {
        return this.usersService.updateDepartment(id, data as any);
    }

    @Delete('departments/:id')
    @ApiOperation({ summary: 'Delete department' })
    removeDepartment(@Param('id') id: string) {
        return this.usersService.removeDepartment(id);
    }

    // ── Designations ──
    @Post('designations')
    @ApiOperation({ summary: 'Create designation' })
    @ApiBody({ type: CreateDesignationDto })
    createDesignation(@Body() dto: CreateDesignationDto, @Req() req: any) {
        if (!dto.tenantId && req.tenantId) dto.tenantId = req.tenantId;
        return this.usersService.createDesignation(dto);
    }

    @Get('designations/list')
    @ApiOperation({ summary: 'List designations with pagination' })
    findAllDesignations(@Query() query: PaginationQueryDto, @Req() req: any) {
        return this.usersService.findAllDesignations(req.tenantId, query);
    }

    @Get('designations/:id')
    @ApiOperation({ summary: 'Get designation by ID' })
    findDesignation(@Param('id') id: string) {
        return this.usersService.findDesignationById(id);
    }

    @Put('designations/:id')
    @ApiOperation({ summary: 'Update designation' })
    @ApiBody({ type: CreateDesignationDto, required: false })
    updateDesignation(@Param('id') id: string, @Body() data: Partial<CreateDesignationDto>) {
        return this.usersService.updateDesignation(id, data as any);
    }

    @Delete('designations/:id')
    @ApiOperation({ summary: 'Delete designation' })
    removeDesignation(@Param('id') id: string) {
        return this.usersService.removeDesignation(id);
    }
}
