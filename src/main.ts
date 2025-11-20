import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable global validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Enable CORS
  app.enableCors();

  // Swagger configuration
  const config = new DocumentBuilder()
    .setTitle('Application Review System API')
    .setDescription(
      'API for managing application submissions, screening, and evaluation workflows',
    )
    .setVersion('1.0')
    .addTag('applications', 'Application submission endpoints')
    .addTag('screenings', 'Screening workflow endpoints')
    .addTag('evaluations', 'Evaluation workflow endpoints')
    .addTag('results', 'Consolidated results endpoints')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`\nApplication is running on: http://localhost:${port}`);
  console.log(`Swagger documentation available at: http://localhost:${port}/api\n`);
}
bootstrap();
