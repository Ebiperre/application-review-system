import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Evaluation, EvaluationDocument } from '../schemas/evaluation.schema';
import { CreateEvaluationDto } from '../dto/create-evaluation.dto';
import { ApplicationsService } from '../applications/applications.service';
import { ScreeningsService } from '../screenings/screenings.service';
import { ScoringService } from '../services/scoring.service';
import { ScreeningStatus } from '../schemas/screening.schema';

@Injectable()
export class EvaluationsService {
  constructor(
    @InjectModel(Evaluation.name)
    private evaluationModel: Model<EvaluationDocument>,
    private readonly applicationsService: ApplicationsService,
    private readonly screeningsService: ScreeningsService,
    private readonly scoringService: ScoringService,
  ) {}

  async create(applicationId: string, createEvaluationDto: CreateEvaluationDto) {
    await this.applicationsService.findOne(applicationId);

    let screening;
    try {
      screening = await this.screeningsService.getScreeningByApplicationId(
        applicationId,
      );
    } catch (error) {
      throw new BadRequestException(
        'Application must be screened before evaluation',
      );
    }

    if (screening.status !== ScreeningStatus.APPROVED) {
      throw new BadRequestException(
        `Application cannot be evaluated. Current screening status: ${screening.status}`,
      );
    }

    const finalScore = this.scoringService.calculateEvaluatorScore({
      problemClarity: createEvaluationDto.problemClarity,
      solutionFeasibility: createEvaluationDto.solutionFeasibility,
      marketPotential: createEvaluationDto.marketPotential,
      teamCapacity: createEvaluationDto.teamCapacity,
    });

    const evaluation = new this.evaluationModel({
      applicationId,
      ...createEvaluationDto,
      finalScore,
    });

    return evaluation.save();
  }

  async getEvaluationsByApplicationId(applicationId: string) {
    return this.evaluationModel.find({ applicationId }).exec();
  }

  async findAll() {
    return this.evaluationModel.find().exec();
  }

  async calculateApplicationScore(applicationId: string): Promise<number> {
    const evaluations = await this.getEvaluationsByApplicationId(applicationId);
    if (evaluations.length === 0) return 0;

    const evaluatorScores = evaluations.map((e) => e.finalScore);
    return this.scoringService.calculateApplicationFinalScore(evaluatorScores);
  }

  async getPerCriterionAverages(applicationId: string) {
    const evaluations = await this.getEvaluationsByApplicationId(applicationId);
    return this.scoringService.calculatePerCriterionAverages(evaluations);
  }
}
