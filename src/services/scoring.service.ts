import { Injectable } from '@nestjs/common';

@Injectable()
export class ScoringService {
  // Criterion weights as per requirements
  private readonly weights = {
    problemClarity: 0.25,
    solutionFeasibility: 0.25,
    marketPotential: 0.30,
    teamCapacity: 0.20,
  };

  calculateEvaluatorScore(scores: {
    problemClarity: number;
    solutionFeasibility: number;
    marketPotential: number;
    teamCapacity: number;
  }): number {
    const finalScore =
      scores.problemClarity * this.weights.problemClarity +
      scores.solutionFeasibility * this.weights.solutionFeasibility +
      scores.marketPotential * this.weights.marketPotential +
      scores.teamCapacity * this.weights.teamCapacity;

    return Math.round(finalScore * 100) / 100;
  }

  calculateApplicationFinalScore(evaluatorScores: number[]): number {
    if (evaluatorScores.length === 0) return 0;

    const sum = evaluatorScores.reduce((acc, score) => acc + score, 0);
    const average = sum / evaluatorScores.length;

    return Math.round(average * 100) / 100;
  }

  calculatePerCriterionAverages(
    evaluations: Array<{
      problemClarity: number;
      solutionFeasibility: number;
      marketPotential: number;
      teamCapacity: number;
    }>,
  ) {
    if (evaluations.length === 0) {
      return {
        problemClarity: 0,
        solutionFeasibility: 0,
        marketPotential: 0,
        teamCapacity: 0,
      };
    }

    const totals = evaluations.reduce(
      (acc, e) => ({
        problemClarity: acc.problemClarity + e.problemClarity,
        solutionFeasibility: acc.solutionFeasibility + e.solutionFeasibility,
        marketPotential: acc.marketPotential + e.marketPotential,
        teamCapacity: acc.teamCapacity + e.teamCapacity,
      }),
      { problemClarity: 0, solutionFeasibility: 0, marketPotential: 0, teamCapacity: 0 },
    );

    const count = evaluations.length;
    return {
      problemClarity: Math.round((totals.problemClarity / count) * 100) / 100,
      solutionFeasibility: Math.round((totals.solutionFeasibility / count) * 100) / 100,
      marketPotential: Math.round((totals.marketPotential / count) * 100) / 100,
      teamCapacity: Math.round((totals.teamCapacity / count) * 100) / 100,
    };
  }

  getWeights() {
    return { ...this.weights };
  }
}
