import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';

@Processor('email')
export class EmailProcessor extends WorkerHost {
    private readonly logger = new Logger(EmailProcessor.name);

    async process(job: Job<any, any, string>): Promise<any> {
        this.logger.log(`Processing email job ${job.id} of type ${job.name}`);
        this.logger.debug(job.data);

        // Simulate sending email
        await new Promise((resolve) => setTimeout(resolve, 2000));

        this.logger.log(`Email job ${job.id} completed successfully`);
        return { status: 'sent' };
    }
}
