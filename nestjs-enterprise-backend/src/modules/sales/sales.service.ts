import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Company } from './entities/company.entity';
import { Contact } from './entities/contact.entity';
import { Lead } from './entities/lead.entity';
import { QuickLead } from './entities/quick-lead.entity';
import { LeadSource } from './entities/lead-source.entity';
import { LeadStage } from './entities/lead-stage.entity';
import { LeadStageHistory } from './entities/lead-stage-history.entity';
import { Deal } from './entities/deal.entity';
import { DealStage } from './entities/deal-stage.entity';
import { DealStageHistory } from './entities/deal-stage-history.entity';
import { SalesActivity } from './entities/sales-activity.entity';
import { Task } from './entities/task.entity';
import { Note } from './entities/note.entity';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { createPagination } from '../../common/utils/pagination.util';

@Injectable()
export class SalesService {
    constructor(
        @InjectRepository(Company) private readonly companyRepo: Repository<Company>,
        @InjectRepository(Contact) private readonly contactRepo: Repository<Contact>,
        @InjectRepository(Lead) private readonly leadRepo: Repository<Lead>,
        @InjectRepository(QuickLead) private readonly quickLeadRepo: Repository<QuickLead>,
        @InjectRepository(LeadSource) private readonly sourceRepo: Repository<LeadSource>,
        @InjectRepository(LeadStage) private readonly leadStageRepo: Repository<LeadStage>,
        @InjectRepository(LeadStageHistory) private readonly leadHistoryRepo: Repository<LeadStageHistory>,
        @InjectRepository(Deal) private readonly dealRepo: Repository<Deal>,
        @InjectRepository(DealStage) private readonly dealStageRepo: Repository<DealStage>,
        @InjectRepository(DealStageHistory) private readonly dealHistoryRepo: Repository<DealStageHistory>,
        @InjectRepository(SalesActivity) private readonly activityRepo: Repository<SalesActivity>,
        @InjectRepository(Task) private readonly taskRepo: Repository<Task>,
        @InjectRepository(Note) private readonly noteRepo: Repository<Note>,
    ) { }

    // ══════════ COMPANIES ══════════
    async createCompany(tenantId: string, dto: Partial<Company>) {
        return this.companyRepo.save(this.companyRepo.create({ ...dto, tenantId }));
    }
    async findAllCompanies(tenantId: string, query: PaginationQueryDto) {
        const where: any = { tenantId };
        if (query.search) where.name = ILike(`%${query.search}%`);
        const [data, total] = await this.companyRepo.findAndCount({
            where, order: { [query.sortBy || 'createdAt']: query.sortOrder || 'DESC' } as any,
            skip: (query.page - 1) * query.limit, take: query.limit,
        });
        return createPagination(data, total, query);
    }
    async findCompanyById(id: string) {
        const c = await this.companyRepo.findOne({ where: { id } as any });
        if (!c) throw new NotFoundException(`Company ${id} not found`);
        return c;
    }
    async updateCompany(id: string, data: Partial<Company>) {
        await this.findCompanyById(id);
        await this.companyRepo.update(id, data);
        return this.findCompanyById(id);
    }
    async removeCompany(id: string) { await this.companyRepo.softDelete(id); }

    // ══════════ CONTACTS ══════════
    async createContact(tenantId: string, dto: Partial<Contact>) {
        return this.contactRepo.save(this.contactRepo.create({ ...dto, tenantId }));
    }
    async findAllContacts(tenantId: string, query: PaginationQueryDto) {
        const where: any = { tenantId };
        if (query.search) where.firstName = ILike(`%${query.search}%`);
        const [data, total] = await this.contactRepo.findAndCount({
            where, order: { [query.sortBy || 'createdAt']: query.sortOrder || 'DESC' } as any,
            skip: (query.page - 1) * query.limit, take: query.limit,
        });
        return createPagination(data, total, query);
    }
    async findContactById(id: string) {
        const c = await this.contactRepo.findOne({ where: { id } as any });
        if (!c) throw new NotFoundException(`Contact ${id} not found`);
        return c;
    }
    async updateContact(id: string, data: Partial<Contact>) {
        await this.findContactById(id);
        await this.contactRepo.update(id, data);
        return this.findContactById(id);
    }
    async removeContact(id: string) { await this.contactRepo.softDelete(id); }

    // ══════════ LEAD SOURCES ══════════
    async createLeadSource(tenantId: string, dto: Partial<LeadSource>) {
        return this.sourceRepo.save(this.sourceRepo.create({ ...dto, tenantId }));
    }
    async findAllLeadSources(tenantId: string) {
        return this.sourceRepo.find({ where: { tenantId, isActive: true }, order: { name: 'ASC' } });
    }

    // ══════════ QUICK LEADS ══════════
    async createQuickLead(tenantId: string, dto: Partial<QuickLead>) {
        return this.quickLeadRepo.save(this.quickLeadRepo.create({ ...dto, tenantId }));
    }
    async findAllQuickLeads(tenantId: string, query: PaginationQueryDto) {
        const where: any = { tenantId, isConverted: false };
        if (query.search) where.name = ILike(`%${query.search}%`);
        const [data, total] = await this.quickLeadRepo.findAndCount({
            where, order: { [query.sortBy || 'createdAt']: query.sortOrder || 'DESC' } as any,
            skip: (query.page - 1) * query.limit, take: query.limit,
        });
        return createPagination(data, total, query);
    }
    async convertQuickLead(quickLeadId: string, leadDto: Partial<Lead>) {
        const ql = await this.quickLeadRepo.findOne({ where: { id: quickLeadId } as any });
        if (!ql) throw new NotFoundException('Quick lead not found');
        const lead = await this.leadRepo.save(this.leadRepo.create({
            ...leadDto, tenantId: ql.tenantId, name: ql.name, phone: ql.phone,
            convertedFromQuickLeadId: (ql as any).id,
        }));
        ql.isConverted = true;
        ql.convertedToLeadId = (lead as any).id;
        await this.quickLeadRepo.save(ql);
        return lead;
    }

    // ══════════ LEADS ══════════
    async createLead(tenantId: string, dto: Partial<Lead>) {
        return this.leadRepo.save(this.leadRepo.create({ ...dto, tenantId }));
    }
    async findAllLeads(tenantId: string, query: PaginationQueryDto) {
        const where: any = { tenantId };
        if (query.search) where.name = ILike(`%${query.search}%`);
        const [data, total] = await this.leadRepo.findAndCount({
            where, order: { [query.sortBy || 'createdAt']: query.sortOrder || 'DESC' } as any,
            skip: (query.page - 1) * query.limit, take: query.limit,
        });
        return createPagination(data, total, query);
    }
    async findLeadById(id: string) {
        const l = await this.leadRepo.findOne({ where: { id } as any });
        if (!l) throw new NotFoundException(`Lead ${id} not found`);
        return l;
    }
    async updateLead(id: string, data: Partial<Lead>) {
        await this.findLeadById(id);
        await this.leadRepo.update(id, data);
        return this.findLeadById(id);
    }
    async changeLeadStage(leadId: string, toStageId: string, userId: string, notes?: string) {
        const lead = await this.findLeadById(leadId);
        const fromStageId = lead.stageId;
        lead.stageId = toStageId;
        await this.leadRepo.save(lead);
        if (fromStageId) {
            await this.leadHistoryRepo.save(this.leadHistoryRepo.create({
                leadId, fromStageId, toStageId, changedByUserId: userId, notes, tenantId: lead.tenantId,
            }));
        }
        return lead;
    }
    async removeLead(id: string) { await this.leadRepo.softDelete(id); }

    // ══════════ LEAD STAGES ══════════
    async createLeadStage(tenantId: string, dto: Partial<LeadStage>) {
        return this.leadStageRepo.save(this.leadStageRepo.create({ ...dto, tenantId }));
    }
    async findAllLeadStages(tenantId: string) {
        return this.leadStageRepo.find({ where: { tenantId }, order: { order: 'ASC' } });
    }

    // ══════════ DEALS ══════════
    async createDeal(tenantId: string, dto: Partial<Deal>) {
        return this.dealRepo.save(this.dealRepo.create({ ...dto, tenantId }));
    }
    async findAllDeals(tenantId: string, query: PaginationQueryDto) {
        const where: any = { tenantId };
        if (query.search) where.title = ILike(`%${query.search}%`);
        const [data, total] = await this.dealRepo.findAndCount({
            where, order: { [query.sortBy || 'createdAt']: query.sortOrder || 'DESC' } as any,
            skip: (query.page - 1) * query.limit, take: query.limit,
        });
        return createPagination(data, total, query);
    }
    async findDealById(id: string) {
        const d = await this.dealRepo.findOne({ where: { id } as any });
        if (!d) throw new NotFoundException(`Deal ${id} not found`);
        return d;
    }
    async updateDeal(id: string, data: Partial<Deal>) {
        await this.findDealById(id);
        await this.dealRepo.update(id, data);
        return this.findDealById(id);
    }
    async changeDealStage(dealId: string, toStageId: string, userId: string, notes?: string) {
        const deal = await this.findDealById(dealId);
        const fromStageId = deal.stageId;
        deal.stageId = toStageId;
        await this.dealRepo.save(deal);
        if (fromStageId) {
            await this.dealHistoryRepo.save(this.dealHistoryRepo.create({
                dealId, fromStageId, toStageId, changedByUserId: userId, notes, tenantId: deal.tenantId,
            }));
        }
        return deal;
    }
    async removeDeal(id: string) { await this.dealRepo.softDelete(id); }

    // ══════════ DEAL STAGES ══════════
    async createDealStage(tenantId: string, dto: Partial<DealStage>) {
        return this.dealStageRepo.save(this.dealStageRepo.create({ ...dto, tenantId }));
    }
    async findAllDealStages(tenantId: string) {
        return this.dealStageRepo.find({ where: { tenantId }, order: { order: 'ASC' } });
    }

    // ══════════ ACTIVITIES ══════════
    async createActivity(tenantId: string, dto: Partial<SalesActivity>) {
        return this.activityRepo.save(this.activityRepo.create({ ...dto, tenantId }));
    }
    async findAllActivities(tenantId: string, query: PaginationQueryDto) {
        const where: any = { tenantId };
        const [data, total] = await this.activityRepo.findAndCount({
            where, order: { [query.sortBy || 'createdAt']: query.sortOrder || 'DESC' } as any,
            skip: (query.page - 1) * query.limit, take: query.limit,
        });
        return createPagination(data, total, query);
    }

    // ══════════ TASKS ══════════
    async createTask(tenantId: string, dto: Partial<Task>) {
        return this.taskRepo.save(this.taskRepo.create({ ...dto, tenantId }));
    }
    async findAllTasks(tenantId: string, query: PaginationQueryDto) {
        const where: any = { tenantId };
        if (query.search) where.title = ILike(`%${query.search}%`);
        const [data, total] = await this.taskRepo.findAndCount({
            where, order: { [query.sortBy || 'createdAt']: query.sortOrder || 'DESC' } as any,
            skip: (query.page - 1) * query.limit, take: query.limit,
        });
        return createPagination(data, total, query);
    }
    async findTaskById(id: string) {
        const t = await this.taskRepo.findOne({ where: { id } as any });
        if (!t) throw new NotFoundException(`Task ${id} not found`);
        return t;
    }
    async updateTask(id: string, data: Partial<Task>) {
        await this.findTaskById(id);
        await this.taskRepo.update(id, data);
        return this.findTaskById(id);
    }

    // ══════════ NOTES ══════════
    async createNote(tenantId: string, dto: Partial<Note>) {
        return this.noteRepo.save(this.noteRepo.create({ ...dto, tenantId }));
    }
    async findAllNotes(tenantId: string, query: PaginationQueryDto) {
        const where: any = { tenantId };
        const [data, total] = await this.noteRepo.findAndCount({
            where, order: { [query.sortBy || 'createdAt']: query.sortOrder || 'DESC' } as any,
            skip: (query.page - 1) * query.limit, take: query.limit,
        });
        return createPagination(data, total, query);
    }
}
