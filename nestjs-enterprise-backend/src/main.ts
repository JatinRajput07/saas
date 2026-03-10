import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import cluster from 'node:cluster';
import os from 'node:os';

import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { TracingInterceptor } from './common/interceptors/tracing.interceptor';
import { RedisIoAdapter } from './websockets/redis-io.adapter';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger:
      process.env.NODE_ENV === 'production'
        ? ['error', 'warn']
        : ['log', 'error', 'warn', 'debug'],
  });

  const configService = app.get(ConfigService);

  // Security
  app.use(helmet());

  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  // Global API Prefix
  app.setGlobalPrefix('api');

  // API Versioning
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  // Global Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // Global Filters
  app.useGlobalFilters(new AllExceptionsFilter());

  // Global Interceptors (tracing + response formatting)
  app.useGlobalInterceptors(new TracingInterceptor(), new ResponseInterceptor());

  // Swagger
  if (process.env.NODE_ENV !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('Enterprise API')
      .setDescription('Enterprise backend API')
      .setVersion('1.0')
      .addBearerAuth()
      .build();

    const document = SwaggerModule.createDocument(app, config);

    SwaggerModule.setup('api/docs', app, document);
  }

  // Redis WebSocket Adapter
  const redisIoAdapter = new RedisIoAdapter(app);

  await redisIoAdapter.connectToRedis(
    configService.get<string>('redis.host') as string,
    configService.get<number>('redis.port') as number,
  );

  app.useWebSocketAdapter(redisIoAdapter);

  const port = process.env.PORT || 3000;

  await app.listen(port);

  console.log(`🚀 Server running on: ${await app.getUrl()}`);
  console.log(`📄 Swagger Docs: ${await app.getUrl()}/api/docs`);
  console.log(`❤️ Health Check: ${await app.getUrl()}/health`);
}

/*
|--------------------------------------------------------------------------
| CLUSTER MODE (Production)
|--------------------------------------------------------------------------
*/

if (process.env.NODE_ENV === 'production') {
  if (cluster.isPrimary) {
    const numCPUs = Math.max(os.cpus().length - 1, 1);

    console.log(`🧠 Master ${process.pid} is running`);
    console.log(`⚡ Forking ${numCPUs} workers...\n`);

    for (let i = 0; i < numCPUs; i++) {
      cluster.fork();
    }

    cluster.on('exit', (worker, code, signal) => {
      console.log(
        `❌ Worker ${worker.process.pid} died. Starting a new worker...`,
      );

      cluster.fork();
    });
  } else {
    bootstrap();
  }
} else {
  // Development mode
  bootstrap();
}