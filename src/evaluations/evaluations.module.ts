import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EvaluationsController } from './evaluations.controller';
import { EvaluationsService } from './evaluations.service';
import { Evaluation, EvaluationSchema } from '../schemas/evaluation.schema';
import { ApplicationsModule } from '../applications/applications.module';
import { ScreeningsModule } from '../screenings/screenings.module';
import { ScoringService } from '../services/scoring.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Evaluation.name, schema: EvaluationSchema },
    ]),
    ApplicationsModule,
    ScreeningsModule,
  ],
  controllers: [EvaluationsController],
  providers: [EvaluationsService, ScoringService],
  exports: [EvaluationsService],
})
export class EvaluationsModule {}
