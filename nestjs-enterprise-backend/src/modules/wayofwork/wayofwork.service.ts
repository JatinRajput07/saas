import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Workflow, WorkflowStatus } from './entities/workflow.entity';
import { WorkflowFile } from './entities/workflow-file.entity';
import { WorkflowLink } from './entities/workflow-link.entity';
import { WorkflowReview } from './entities/workflow-review.entity';
import { WorkflowAssignment } from './entities/workflow-assignment.entity';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { createPagination } from '../../common/utils/pagination.util';

@Injectable()
export class WayOfWorkService {
    constructor(
        @InjectRepository(Workflow) private readonly wfRepo: Repository<Workflow>,
        @InjectRepository(WorkflowFile) private readonly fileRepo: Repository<WorkflowFile>,
        @InjectRepository(WorkflowLink) private readonly linkRepo: Repository<WorkflowLink>,
        @InjectRepository(WorkflowReview) private readonly reviewRepo: Repository<WorkflowReview>,
        @InjectRepository(WorkflowAssignment) private readonly assignRepo: Repository<WorkflowAssignment>,
    ) { }

    // ── Workflows ──
    async create(tenantId: string, userId: string, dto: Partial<Workflow>) {
        return this.wfRepo.save(this.wfRepo.create({ ...dto, tenantId, createdBy: userId }));
    }

    async findAll(tenantId: string, query: PaginationQueryDto) {
        const where: any = { tenantId };
        if (query.search) where.title = ILike(`%${query.search}%`);
        const [data, total] = await this.wfRepo.findAndCount({
            where, order: { [query.sortBy || 'createdAt']: query.sortOrder || 'DESC' } as any,
            skip: (query.page - 1) * query.limit, take: query.limit,
        });
        return createPagination(data, total, query);
    }

    async findApproved(tenantId: string, query: PaginationQueryDto) {
        const where: any = { tenantId, status: WorkflowStatus.APPROVED };
        if (query.search) where.title = ILike(`%${query.search}%`);
        const [data, total] = await this.wfRepo.findAndCount({
            where, order: { [query.sortBy || 'createdAt']: query.sortOrder || 'DESC' } as any,
            skip: (query.page - 1) * query.limit, take: query.limit,
        });
        return createPagination(data, total, query);
    }

    async findPending(tenantId: string) {
        return this.wfRepo.find({ where: { tenantId, status: WorkflowStatus.PENDING }, order: { createdAt: 'ASC' } as any });
    }

    async findById(id: string) {
        const wf = await this.wfRepo.findOne({ where: { id } as any });
        if (!wf) throw new NotFoundException(`Workflow ${id} not found`);
        return wf;
    }

    async update(id: string, data: Partial<Workflow>) {
        await this.findById(id);
        await this.wfRepo.update(id, data);
        return this.findById(id);
    }

    async review(id: string, reviewerUserId: string, decision: string, comments?: string) {
        const wf = await this.findById(id);
        wf.status = decision === 'approved' ? WorkflowStatus.APPROVED : WorkflowStatus.REJECTED;
        await this.wfRepo.save(wf);
        await this.reviewRepo.save(this.reviewRepo.create({
            workflowId: id, tenantId: wf.tenantId, reviewedBy: reviewerUserId, decision, comments,
        }));
        return wf;
    }

    async remove(id: string) { await this.wfRepo.softDelete(id); }

    // ── Files ──
    async addFile(tenantId: string, workflowId: string, dto: Partial<WorkflowFile>) {
        return this.fileRepo.save(this.fileRepo.create({ ...dto, tenantId, workflowId }));
    }
    async findFilesByWorkflow(workflowId: string) {
        return this.fileRepo.find({ where: { workflowId }, order: { createdAt: 'DESC' } as any });
    }

    // ── Links ──
    async addLink(tenantId: string, workflowId: string, dto: Partial<WorkflowLink>) {
        return this.linkRepo.save(this.linkRepo.create({ ...dto, tenantId, workflowId }));
    }
    async findLinksByWorkflow(workflowId: string) {
        return this.linkRepo.find({ where: { workflowId } });
    }

    // ── Reviews ──
    async findReviewsByWorkflow(workflowId: string) {
        return this.reviewRepo.find({ where: { workflowId }, order: { createdAt: 'DESC' } as any });
    }

    // ── Assignments ──
    async assignWorkflow(tenantId: string, dto: Partial<WorkflowAssignment>) {
        return this.assignRepo.save(this.assignRepo.create({ ...dto, tenantId }));
    }
}
