import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ResultsService } from './results.service';

@ApiTags('results')
@Controller('results')
export class ResultsController {
  constructor(private readonly resultsService: ResultsService) {}

  @Get()
  @ApiOperation({ summary: 'Get consolidated results for all applications (Admin Dashboard)' })
  @ApiResponse({ status: 200, description: 'Returns consolidated view of all applications' })
  async getConsolidatedResults() {
    return this.resultsService.getConsolidatedResults();
  }

  @Get(':applicationId')
  @ApiOperation({ summary: 'Get consolidated result for a specific application' })
  @ApiResponse({ status: 200, description: 'Returns detailed consolidated view of the application' })
  @ApiResponse({ status: 404, description: 'Application not found' })
  async getConsolidatedResultByApplicationId(
    @Param('applicationId') applicationId: string,
  ) {
    return this.resultsService.getConsolidatedResultByApplicationId(
      applicationId,
    );
  }
}
