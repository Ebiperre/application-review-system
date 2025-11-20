import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ApplicationsModule } from './applications/applications.module';
import { ScreeningsModule } from './screenings/screenings.module';
import { EvaluationsModule } from './evaluations/evaluations.module';
import { ResultsModule } from './results/results.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/application-review',
    ),
    ApplicationsModule,
    ScreeningsModule,
    EvaluationsModule,
    ResultsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
