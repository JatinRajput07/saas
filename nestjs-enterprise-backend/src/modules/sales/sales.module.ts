import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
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
import { SalesService } from './sales.service';
import { SalesController } from './sales.controller';

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Company, Contact, Lead, QuickLead, LeadSource,
            LeadStage, LeadStageHistory,
            Deal, DealStage, DealStageHistory,
            SalesActivity, Task, Note,
        ]),
    ],
    controllers: [SalesController],
    providers: [SalesService],
    exports: [SalesService],
})
export class SalesModule { }
