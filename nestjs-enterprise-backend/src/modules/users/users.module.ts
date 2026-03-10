import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';
import { Department } from './entities/department.entity';
import { Designation } from './entities/designation.entity';
import { UserSession } from './entities/user-session.entity';

@Module({
    imports: [TypeOrmModule.forFeature([User, Department, Designation, UserSession])],
    controllers: [UsersController],
    providers: [UsersService],
    exports: [UsersService, TypeOrmModule],
})
export class UsersModule { }
