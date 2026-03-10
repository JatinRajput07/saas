import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Project } from './entities/project.entity';
import { ProjectCategory } from './entities/project-category.entity';
import { ProjectClient } from './entities/project-client.entity';
import { ProjectFile } from './entities/project-file.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { createPagination } from '../../common/utils/pagination.util';

@Injectable()
export class PortfolioService {
    constructor(
        @InjectRepository(Project) private readonly projectRepo: Repository<Project>,
        @InjectRepository(ProjectCategory) private readonly catRepo: Repository<ProjectCategory>,
        @InjectRepository(ProjectClient) private readonly clientRepo: Repository<ProjectClient>,
        @InjectRepository(ProjectFile) private readonly fileRepo: Repository<ProjectFile>,
    ) { }

    // ── Projects ──
    async createProject(tenantId: string, dto: CreateProjectDto) {
        return this.projectRepo.save(this.projectRepo.create({ ...dto, tenantId }));
    }

    async findAllProjects(tenantId: string, query: PaginationQueryDto) {
        const where: any = { tenantId };
        if (query.search) where.name = ILike(`%${query.search}%`);
        const [data, total] = await this.projectRepo.findAndCount({
            where, order: { [query.sortBy || 'createdAt']: query.sortOrder || 'DESC' },
            skip: (query.page - 1) * query.limit, take: query.limit,
        });
        return createPagination(data, total, query);
    }

    async findProjectById(id: string) {
        const p = await this.projectRepo.findOne({ where: { id } as any });
        if (!p) throw new NotFoundException(`Project ${id} not found`);
        return p;
    }

    async updateProject(id: string, data: Partial<Project>) {
        await this.findProjectById(id);
        await this.projectRepo.update(id, data);
        return this.findProjectById(id);
    }

    async removeProject(id: string) { await this.projectRepo.softDelete(id); }

    // ── Categories ──
    async createCategory(tenantId: string, dto: Partial<ProjectCategory>) {
        return this.catRepo.save(this.catRepo.create({ ...dto, tenantId }));
    }

    async findAllCategories(tenantId: string) {
        return this.catRepo.find({ where: { tenantId }, order: { name: 'ASC' } });
    }

    async updateCategory(id: string, data: Partial<ProjectCategory>) {
        await this.catRepo.update(id, data);
        return this.catRepo.findOne({ where: { id } as any });
    }

    async removeCategory(id: string) { await this.catRepo.softDelete(id); }

    // ── Clients ──
    async createClient(tenantId: string, dto: Partial<ProjectClient>) {
        return this.clientRepo.save(this.clientRepo.create({ ...dto, tenantId }));
    }

    async findAllClients(tenantId: string, query: PaginationQueryDto) {
        const where: any = { tenantId };
        if (query.search) where.companyName = ILike(`%${query.search}%`);
        const [data, total] = await this.clientRepo.findAndCount({
            where, order: { [query.sortBy || 'createdAt']: query.sortOrder || 'DESC' },
            skip: (query.page - 1) * query.limit, take: query.limit,
        });
        return createPagination(data, total, query);
    }

    async findClientById(id: string) {
        const c = await this.clientRepo.findOne({ where: { id } as any });
        if (!c) throw new NotFoundException(`Client ${id} not found`);
        return c;
    }

    async updateClient(id: string, data: Partial<ProjectClient>) {
        await this.clientRepo.update(id, data);
        return this.findClientById(id);
    }

    async removeClient(id: string) { await this.clientRepo.softDelete(id); }

    // ── Files ──
    async addFile(tenantId: string, projectId: string, dto: Partial<ProjectFile>) {
        return this.fileRepo.save(this.fileRepo.create({ ...dto, tenantId, projectId }));
    }

    async findFilesByProject(projectId: string) {
        return this.fileRepo.find({ where: { projectId }, order: { createdAt: 'DESC' } as any });
    }

    async removeFile(id: string) { await this.fileRepo.softDelete(id); }
}
