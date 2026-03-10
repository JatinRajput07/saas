import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Project } from './entities/project.entity';
import { ProjectCategory } from './entities/project-category.entity';
import { ProjectClient } from './entities/project-client.entity';
import { ProjectFile } from './entities/project-file.entity';
import { ProjectLink } from './entities/project-link.entity';
import { PortfolioService } from './portfolio.service';
import { PortfolioController } from './portfolio.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Project, ProjectCategory, ProjectClient, ProjectFile, ProjectLink])],
    controllers: [PortfolioController],
    providers: [PortfolioService],
    exports: [PortfolioService],
})
export class PortfolioModule { }
