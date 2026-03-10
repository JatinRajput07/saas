import { Controller, Get, Post, UseInterceptors } from '@nestjs/common';
import { AppService } from './app.service';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { CacheInterceptor, CacheKey, CacheTTL } from '@nestjs/cache-manager';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('app')
@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @InjectQueue('email') private readonly emailQueue: Queue,
  ) { }

  @Get()
  @ApiOperation({ summary: 'Default heartbeat check route' })
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('cached-endpoint')
  @UseInterceptors(CacheInterceptor)
  @CacheKey('custom_key')
  @CacheTTL(300) // cache for 300 seconds
  @ApiOperation({ summary: 'Example of redis cached endpoint' })
  async getCachedData() {
    // Simulate complex calculation or DB fetch
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return { data: 'This is cached data using Redis interceptor!' };
  }

  @Post('test-queue')
  @ApiOperation({ summary: 'Example of producing a queue job for BullMQ email queue' })
  async testQueue() {
    const job = await this.emailQueue.add('send-welcome-email', {
      email: 'test@example.com',
      message: 'Welcome to the enterprise platform!',
    });
    return { message: 'Job added to queue successfully!', jobId: job.id };
  }
}
