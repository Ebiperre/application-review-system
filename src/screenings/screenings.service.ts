import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Screening, ScreeningDocument, ScreeningStatus } from '../schemas/screening.schema';
import { CreateScreeningDto } from '../dto/create-screening.dto';
import { ApplicationsService } from '../applications/applications.service';

@Injectable()
export class ScreeningsService {
  constructor(
    @InjectModel(Screening.name)
    private screeningModel: Model<ScreeningDocument>,
    private readonly applicationsService: ApplicationsService,
  ) {}

  async getPendingApplications() {
    const allApplications = await this.applicationsService.findAll();
    const screenedIds = await this.screeningModel.distinct('applicationId').exec();

    return allApplications.filter(
      (app) => !screenedIds.includes(app.applicationId),
    );
  }

  async createOrUpdate(applicationId: string, createScreeningDto: CreateScreeningDto) {
    await this.applicationsService.findOne(applicationId);

    const existing = await this.screeningModel.findOne({ applicationId }).exec();

    if (existing) {
      existing.status = createScreeningDto.status;
      existing.comment = createScreeningDto.comment;
      existing.screenerId = createScreeningDto.screenerId;
      return existing.save();
    }

    const screening = new this.screeningModel({
      applicationId,
      ...createScreeningDto,
    });

    return screening.save();
  }

  async getScreeningByApplicationId(applicationId: string) {
    const screening = await this.screeningModel.findOne({ applicationId }).exec();
    if (!screening) {
      throw new NotFoundException(`No screening found for application ${applicationId}`);
    }
    return screening;
  }

  async getApprovedApplications() {
    const approved = await this.screeningModel
      .find({ status: ScreeningStatus.APPROVED })
      .exec();

    const approvedIds = approved.map((s) => s.applicationId);
    const applications = await this.applicationsService.findAll();

    return applications.filter((app) =>
      approvedIds.includes(app.applicationId),
    );
  }

  async findAll() {
    return this.screeningModel.find().exec();
  }
}
