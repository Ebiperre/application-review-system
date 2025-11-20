import { Body, Controller, Get, Param, Post, ValidationPipe } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { EvaluationsService } from './evaluations.service';
import { CreateEvaluationDto } from '../dto/create-evaluation.dto';
import { ScreeningsService } from '../screenings/screenings.service';

@ApiTags('evaluations')
@Controller('evaluations')
export class EvaluationsController {
  constructor(
    private readonly evaluationsService: EvaluationsService,
    private readonly screeningsService: ScreeningsService,
  ) {}

  @Get('approved-applications')
  @ApiOperation({ summary: 'Get all approved applications ready for evaluation' })
  @ApiResponse({ status: 200, description: 'Returns approved applications' })
  async getApprovedApplications() {
    return this.screeningsService.getApprovedApplications();
  }

  @Post(':applicationId')
  @ApiOperation({ summary: 'Submit an evaluation for an approved application' })
  @ApiResponse({ status: 201, description: 'Evaluation submitted successfully' })
  @ApiResponse({ status: 400, description: 'Application not approved or invalid data' })
  @ApiResponse({ status: 404, description: 'Application not found' })
  async create(
    @Param('applicationId') applicationId: string,
    @Body(ValidationPipe) createEvaluationDto: CreateEvaluationDto,
  ) {
    return this.evaluationsService.create(applicationId, createEvaluationDto);
  }

  @Get(':applicationId')
  @ApiOperation({ summary: 'Get all evaluations for a specific application' })
  @ApiResponse({ status: 200, description: 'Returns all evaluations for the application' })
  async getByApplicationId(@Param('applicationId') applicationId: string) {
    return this.evaluationsService.getEvaluationsByApplicationId(applicationId);
  }

  @Get(':applicationId/score')
  @ApiOperation({ summary: 'Get the final weighted score for an application' })
  @ApiResponse({ status: 200, description: 'Returns the final application score' })
  async getApplicationScore(@Param('applicationId') applicationId: string) {
    const finalScore = await this.evaluationsService.calculateApplicationScore(
      applicationId,
    );
    return { applicationId, finalScore };
  }

  @Get()
  @ApiOperation({ summary: 'Get all evaluations' })
  @ApiResponse({ status: 200, description: 'Returns all evaluations' })
  async findAll() {
    return this.evaluationsService.findAll();
  }
}
