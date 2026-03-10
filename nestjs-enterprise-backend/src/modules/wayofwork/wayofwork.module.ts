import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Workflow } from './entities/workflow.entity';
import { WorkflowFile } from './entities/workflow-file.entity';
import { WorkflowLink } from './entities/workflow-link.entity';
import { WorkflowReview } from './entities/workflow-review.entity';
import { WorkflowAssignment } from './entities/workflow-assignment.entity';
import { WayOfWorkService } from './wayofwork.service';
import { WayOfWorkController } from './wayofwork.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Workflow, WorkflowFile, WorkflowLink, WorkflowReview, WorkflowAssignment])],
    controllers: [WayOfWorkController],
    providers: [WayOfWorkService],
    exports: [WayOfWorkService, TypeOrmModule],
})
export class WayOfWorkModule { }
