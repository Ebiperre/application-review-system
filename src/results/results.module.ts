import { Module } from '@nestjs/common';
import { ResultsController } from './results.controller';
import { ResultsService } from './results.service';
import { ApplicationsModule } from '../applications/applications.module';
import { ScreeningsModule } from '../screenings/screenings.module';
import { EvaluationsModule } from '../evaluations/evaluations.module';

@Module({
  imports: [ApplicationsModule, ScreeningsModule, EvaluationsModule],
  controllers: [ResultsController],
  providers: [ResultsService],
})
export class ResultsModule {}
