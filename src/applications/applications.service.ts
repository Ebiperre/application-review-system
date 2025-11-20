import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Application, ApplicationDocument } from '../schemas/application.schema';
import { CreateApplicationDto } from '../dto/create-application.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ApplicationsService {
  constructor(
    @InjectModel(Application.name)
    private applicationModel: Model<ApplicationDocument>,
  ) {}

  async create(createApplicationDto: CreateApplicationDto) {
    const applicationId = this.generateApplicationId();

    const application = new this.applicationModel({
      applicationId,
      ...createApplicationDto,
    });

    const saved = await application.save();

    return {
      applicationId: saved.applicationId,
      fullName: saved.fullName,
      email: saved.email,
      programName: saved.programName,
      question1: saved.question1,
      question2: saved.question2,
      question3: saved.question3,
      createdAt: saved.createdAt,
    };
  }

  async findAll() {
    return this.applicationModel.find().exec();
  }

  async findOne(applicationId: string) {
    const application = await this.applicationModel.findOne({ applicationId }).exec();
    if (!application) {
      throw new NotFoundException(`Application with ID ${applicationId} not found`);
    }
    return application;
  }

  private generateApplicationId(): string {
    return `APP-${uuidv4().substring(0, 8).toUpperCase()}`;
  }
}
