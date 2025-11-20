import { Injectable } from '@nestjs/common';
import { ApplicationsService } from '../applications/applications.service';
import { ScreeningsService } from '../screenings/screenings.service';
import { EvaluationsService } from '../evaluations/evaluations.service';

@Injectable()
export class ResultsService {
  constructor(
    private readonly applicationsService: ApplicationsService,
    private readonly screeningsService: ScreeningsService,
    private readonly evaluationsService: EvaluationsService,
  ) {}

  async getConsolidatedResults() {
    const applications = await this.applicationsService.findAll();
    const allScreenings = await this.screeningsService.findAll();
    const allEvaluations = await this.evaluationsService.findAll();

    const results = await Promise.all(
      applications.map(async (application) => {
        const screening = allScreenings.find(
          (s) => s.applicationId === application.applicationId,
        );

        const evaluations = allEvaluations.filter(
          (e) => e.applicationId === application.applicationId,
        );

        const finalScore =
          await this.evaluationsService.calculateApplicationScore(
            application.applicationId,
          );

        const perCriterionAverages =
          evaluations.length > 0
            ? await this.evaluationsService.getPerCriterionAverages(
                application.applicationId,
              )
            : null;

        return {
          applicationId: application.applicationId,
          applicantDetails: {
            fullName: application.fullName,
            email: application.email,
            programName: application.programName,
          },
          submittedAt: application.createdAt,
          screening: screening
            ? {
                status: screening.status,
                comment: screening.comment,
                screenerId: screening.screenerId,
                screenedAt: screening.createdAt,
              }
            : null,
          evaluationSummary: {
            numberOfEvaluations: evaluations.length,
            finalWeightedScore: finalScore,
            perCriterionAverages,
          },
        };
      }),
    );

    return results;
  }

  async getConsolidatedResultByApplicationId(applicationId: string) {
    const application = await this.applicationsService.findOne(applicationId);

    let screening: any = null;
    try {
      screening = await this.screeningsService.getScreeningByApplicationId(
        applicationId,
      );
    } catch (error) {
      // No screening found
    }

    const evaluations =
      await this.evaluationsService.getEvaluationsByApplicationId(
        applicationId,
      );

    const finalScore =
      await this.evaluationsService.calculateApplicationScore(applicationId);

    const perCriterionAverages =
      evaluations.length > 0
        ? await this.evaluationsService.getPerCriterionAverages(applicationId)
        : null;

    return {
      applicationId: application.applicationId,
      applicantDetails: {
        fullName: application.fullName,
        email: application.email,
        programName: application.programName,
        question1: application.question1,
        question2: application.question2,
        question3: application.question3,
      },
      submittedAt: application.createdAt,
      screening: screening
        ? {
            status: screening.status,
            comment: screening.comment,
            screenerId: screening.screenerId,
            screenedAt: screening.createdAt,
          }
        : null,
      evaluationSummary: {
        numberOfEvaluations: evaluations.length,
        finalWeightedScore: finalScore,
        perCriterionAverages,
        evaluations: evaluations.map((e) => ({
          evaluatorId: e.evaluatorId,
          scores: {
            problemClarity: e.problemClarity,
            solutionFeasibility: e.solutionFeasibility,
            marketPotential: e.marketPotential,
            teamCapacity: e.teamCapacity,
          },
          finalScore: e.finalScore,
          comment: e.comment,
          evaluatedAt: e.createdAt,
        })),
      },
    };
  }
}
