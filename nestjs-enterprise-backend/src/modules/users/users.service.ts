import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { User } from './entities/user.entity';
import { Department } from './entities/department.entity';
import { Designation } from './entities/designation.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { CreateDesignationDto } from './dto/create-designation.dto';
import { hashPassword } from '../../common/utils/password.util';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { createPagination } from '../../common/utils/pagination.util';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User) private readonly userRepo: Repository<User>,
        @InjectRepository(Department) private readonly deptRepo: Repository<Department>,
        @InjectRepository(Designation) private readonly desigRepo: Repository<Designation>,
    ) { }

    // ══════════ USERS ══════════

    async create(dto: CreateUserDto): Promise<User> {
        const existing = await this.userRepo.findOne({ where: { email: dto.email } });
        if (existing) throw new ConflictException('Email already exists');

        const hashedPassword = await hashPassword(dto.password);
        const user = this.userRepo.create({ ...dto, password: hashedPassword });
        return this.userRepo.save(user);
    }

    async findAll(tenantId: string, query: PaginationQueryDto) {
        const { page, limit, search, sortBy, sortOrder } = query;
        const where: any = { tenantId };

        if (search) {
            where.name = ILike(`%${search}%`);
        }

        const [data, total] = await this.userRepo.findAndCount({
            where,
            order: { [sortBy || 'createdAt']: sortOrder || 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });

        return createPagination(data, total, { page, limit });
    }

    async findOne(id: string): Promise<User> {
        const user = await this.userRepo.findOne({ where: { id } });
        if (!user) throw new NotFoundException(`User ${id} not found`);
        return user;
    }

    async findByEmail(email: string): Promise<User> {
        const user = await this.userRepo.findOne({ where: { email } });
        if (!user) throw new NotFoundException(`User with email ${email} not found`);
        return user;
    }

    async update(id: string, data: Partial<User>): Promise<User> {
        await this.findOne(id);
        await this.userRepo.update(id, data);
        return this.findOne(id);
    }

    async remove(id: string): Promise<void> {
        const user = await this.findOne(id);
        await this.userRepo.softDelete(user.id);
    }

    async findByManager(managerId: string): Promise<User[]> {
        return this.userRepo.find({ where: { managerId } });
    }

    // ══════════ DEPARTMENTS ══════════

    async createDepartment(dto: CreateDepartmentDto): Promise<Department> {
        const dept = this.deptRepo.create(dto);
        return this.deptRepo.save(dept);
    }

    async findAllDepartments(tenantId: string, query: PaginationQueryDto) {
        const { page, limit, search, sortBy, sortOrder } = query;
        const where: any = { tenantId };
        if (search) where.name = ILike(`%${search}%`);

        const [data, total] = await this.deptRepo.findAndCount({
            where,
            order: { [sortBy || 'createdAt']: sortOrder || 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });
        return createPagination(data, total, { page, limit });
    }

    async findDepartmentById(id: string): Promise<Department> {
        const dept = await this.deptRepo.findOne({ where: { id } });
        if (!dept) throw new NotFoundException(`Department ${id} not found`);
        return dept;
    }

    async updateDepartment(id: string, data: Partial<Department>): Promise<Department> {
        await this.findDepartmentById(id);
        await this.deptRepo.update(id, data);
        return this.findDepartmentById(id);
    }

    async removeDepartment(id: string): Promise<void> {
        await this.findDepartmentById(id);
        await this.deptRepo.softDelete(id);
    }

    // ══════════ DESIGNATIONS ══════════

    async createDesignation(dto: CreateDesignationDto): Promise<Designation> {
        const desig = this.desigRepo.create(dto);
        return this.desigRepo.save(desig);
    }

    async findAllDesignations(tenantId: string, query: PaginationQueryDto) {
        const { page, limit, search, sortBy, sortOrder } = query;
        const where: any = { tenantId };
        if (search) where.name = ILike(`%${search}%`);

        const [data, total] = await this.desigRepo.findAndCount({
            where,
            order: { [sortBy || 'createdAt']: sortOrder || 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });
        return createPagination(data, total, { page, limit });
    }

    async findDesignationById(id: string): Promise<Designation> {
        const desig = await this.desigRepo.findOne({ where: { id } });
        if (!desig) throw new NotFoundException(`Designation ${id} not found`);
        return desig;
    }

    async updateDesignation(id: string, data: Partial<Designation>): Promise<Designation> {
        await this.findDesignationById(id);
        await this.desigRepo.update(id, data);
        return this.findDesignationById(id);
    }

    async removeDesignation(id: string): Promise<void> {
        await this.findDesignationById(id);
        await this.desigRepo.softDelete(id);
    }
}
