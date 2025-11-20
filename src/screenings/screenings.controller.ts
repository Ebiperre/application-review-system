import { Body, Controller, Get, Param, Post, Put, ValidationPipe } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ScreeningsService } from './screenings.service';
import { CreateScreeningDto } from '../dto/create-screening.dto';

@ApiTags('screenings')
@Controller('screenings')
export class ScreeningsController {
  constructor(private readonly screeningsService: ScreeningsService) {}

  @Get('pending')
  @ApiOperation({ summary: 'Get all applications pending screening' })
  @ApiResponse({ status: 200, description: 'Returns applications without screening decisions' })
  async getPending() {
    return this.screeningsService.getPendingApplications();
  }

  @Get('approved')
  @ApiOperation({ summary: 'Get all approved applications' })
  @ApiResponse({ status: 200, description: 'Returns all approved applications' })
  async getApproved() {
    return this.screeningsService.getApprovedApplications();
  }

  @Post(':applicationId')
  @ApiOperation({ summary: 'Submit a screening decision for an application' })
  @ApiResponse({ status: 201, description: 'Screening decision submitted successfully' })
  @ApiResponse({ status: 404, description: 'Application not found' })
  async create(
    @Param('applicationId') applicationId: string,
    @Body(ValidationPipe) createScreeningDto: CreateScreeningDto,
  ) {
    return this.screeningsService.createOrUpdate(applicationId, createScreeningDto);
  }

  @Put(':applicationId')
  @ApiOperation({ summary: 'Update a screening decision for an application' })
  @ApiResponse({ status: 200, description: 'Screening decision updated successfully' })
  @ApiResponse({ status: 404, description: 'Application not found' })
  async update(
    @Param('applicationId') applicationId: string,
    @Body(ValidationPipe) createScreeningDto: CreateScreeningDto,
  ) {
    return this.screeningsService.createOrUpdate(applicationId, createScreeningDto);
  }

  @Get(':applicationId')
  @ApiOperation({ summary: 'Get screening decision for a specific application' })
  @ApiResponse({ status: 200, description: 'Returns the screening decision' })
  @ApiResponse({ status: 404, description: 'Screening not found' })
  async getByApplicationId(@Param('applicationId') applicationId: string) {
    return this.screeningsService.getScreeningByApplicationId(applicationId);
  }

  @Get()
  @ApiOperation({ summary: 'Get all screenings' })
  @ApiResponse({ status: 200, description: 'Returns all screening decisions' })
  async findAll() {
    return this.screeningsService.findAll();
  }
}
