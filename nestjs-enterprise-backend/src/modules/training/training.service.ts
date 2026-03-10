import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TrainingAssignment, TrainingStatus } from './entities/training-assignment.entity';
import { TrainingTest } from './entities/training-test.entity';
import { TrainingQuestion } from './entities/training-question.entity';
import { TrainingAnswer } from './entities/training-answer.entity';
import { TrainingResult } from './entities/training-result.entity';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { createPagination } from '../../common/utils/pagination.util';

@Injectable()
export class TrainingService {
    constructor(
        @InjectRepository(TrainingAssignment) private readonly assignRepo: Repository<TrainingAssignment>,
        @InjectRepository(TrainingTest) private readonly testRepo: Repository<TrainingTest>,
        @InjectRepository(TrainingQuestion) private readonly questionRepo: Repository<TrainingQuestion>,
        @InjectRepository(TrainingAnswer) private readonly answerRepo: Repository<TrainingAnswer>,
        @InjectRepository(TrainingResult) private readonly resultRepo: Repository<TrainingResult>,
    ) { }

    // ── Assignments ──
    async assign(tenantId: string, assignedByUserId: string, dto: Partial<TrainingAssignment>) {
        return this.assignRepo.save(this.assignRepo.create({ ...dto, tenantId, assignedByUserId }));
    }

    async findAllAssignments(tenantId: string, query: PaginationQueryDto) {
        const [data, total] = await this.assignRepo.findAndCount({
            where: { tenantId },
            order: { [query.sortBy || 'createdAt']: query.sortOrder || 'DESC' } as any,
            skip: (query.page - 1) * query.limit, take: query.limit,
        });
        return createPagination(data, total, query);
    }

    async findMyAssignments(userId: string, query: PaginationQueryDto) {
        const [data, total] = await this.assignRepo.findAndCount({
            where: { assignedToUserId: userId },
            order: { [query.sortBy || 'createdAt']: query.sortOrder || 'DESC' } as any,
            skip: (query.page - 1) * query.limit, take: query.limit,
        });
        return createPagination(data, total, query);
    }

    async startTraining(assignmentId: string) {
        const a = await this.assignRepo.findOne({ where: { id: assignmentId } as any });
        if (!a) throw new NotFoundException('Assignment not found');
        a.status = TrainingStatus.IN_PROGRESS;
        a.startedAt = new Date();
        return this.assignRepo.save(a);
    }

    // ── Tests ──
    async createTest(tenantId: string, dto: Partial<TrainingTest>) {
        return this.testRepo.save(this.testRepo.create({ ...dto, tenantId }));
    }

    async findTestsByWorkflow(workflowId: string) {
        return this.testRepo.find({ where: { workflowId } });
    }

    // ── Questions ──
    async createQuestion(tenantId: string, dto: Partial<TrainingQuestion>) {
        return this.questionRepo.save(this.questionRepo.create({ ...dto, tenantId }));
    }

    async findQuestionsByTest(testId: string) {
        return this.questionRepo.find({ where: { testId }, order: { order: 'ASC' } });
    }

    // ── Submit Test ──
    async submitTest(tenantId: string, userId: string, assignmentId: string, testId: string, answers: { questionId: string; selectedOptionIndex: number }[]) {
        const assignment = await this.assignRepo.findOne({ where: { id: assignmentId } as any });
        if (!assignment) throw new NotFoundException('Assignment not found');

        const questions = await this.questionRepo.find({ where: { testId } });
        if (questions.length === 0) throw new BadRequestException('No questions found');

        let correctAnswers = 0;
        const result = await this.resultRepo.save(this.resultRepo.create({
            assignmentId, testId, userId, tenantId,
            totalQuestions: questions.length, correctAnswers: 0, score: 0, passed: false,
        }));

        for (const a of answers) {
            const q = questions.find((q) => (q as any).id === a.questionId);
            const isCorrect = q ? q.correctOptionIndex === a.selectedOptionIndex : false;
            if (isCorrect) correctAnswers++;
            await this.answerRepo.save(this.answerRepo.create({
                resultId: (result as any).id, questionId: a.questionId,
                selectedOptionIndex: a.selectedOptionIndex, isCorrect,
                pointsAwarded: isCorrect && q ? q.points : 0,
            }));
        }

        const score = Math.round((correctAnswers / questions.length) * 100);
        const passed = score >= assignment.passingScore;

        result.correctAnswers = correctAnswers;
        result.score = score;
        result.passed = passed;
        await this.resultRepo.save(result);

        assignment.testScore = score;
        assignment.attempts += 1;
        assignment.status = passed ? TrainingStatus.PASSED : TrainingStatus.FAILED;
        if (passed) assignment.completedAt = new Date();
        await this.assignRepo.save(assignment);

        return result;
    }

    async findResults(assignmentId: string) {
        return this.resultRepo.find({ where: { assignmentId }, order: { createdAt: 'DESC' } as any });
    }
}
