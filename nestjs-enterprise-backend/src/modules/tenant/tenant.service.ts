import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tenant } from './entities/tenant.entity';
import { CreateTenantDto } from './dto/create-tenant.dto';

@Injectable()
export class TenantService {
    constructor(
        @InjectRepository(Tenant)
        private readonly tenantRepo: Repository<Tenant>,
    ) { }

    async create(dto: CreateTenantDto): Promise<Tenant> {
        const existing = await this.tenantRepo.findOne({ where: { slug: dto.slug } });
        if (existing) throw new ConflictException(`Tenant slug "${dto.slug}" already exists`);

        const tenant = this.tenantRepo.create({ ...dto });
        return this.tenantRepo.save(tenant);
    }

    async findAll(): Promise<Tenant[]> {
        return this.tenantRepo.find();
    }

    async findById(id: string): Promise<Tenant> {
        const tenant = await this.tenantRepo.findOne({ where: { id } });
        if (!tenant) throw new NotFoundException(`Tenant ${id} not found`);
        return tenant;
    }

    async findBySlug(slug: string): Promise<Tenant> {
        const tenant = await this.tenantRepo.findOne({ where: { slug } });
        if (!tenant) throw new NotFoundException(`Tenant "${slug}" not found`);
        return tenant;
    }

    async update(id: string, data: Partial<Tenant>): Promise<Tenant> {
        await this.findById(id);
        await this.tenantRepo.update(id, data);
        return this.findById(id);
    }
}
