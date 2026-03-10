import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrainingAssignment } from './entities/training-assignment.entity';
import { TrainingTest } from './entities/training-test.entity';
import { TrainingQuestion } from './entities/training-question.entity';
import { TrainingAnswer } from './entities/training-answer.entity';
import { TrainingResult } from './entities/training-result.entity';
import { TrainingService } from './training.service';
import { TrainingController } from './training.controller';

@Module({
    imports: [TypeOrmModule.forFeature([TrainingAssignment, TrainingTest, TrainingQuestion, TrainingAnswer, TrainingResult])],
    controllers: [TrainingController],
    providers: [TrainingService],
    exports: [TrainingService],
})
export class TrainingModule { }
