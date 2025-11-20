import { Test, TestingModule } from '@nestjs/testing';
import { ScoringService } from './scoring.service';

describe('ScoringService', () => {
  let service: ScoringService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ScoringService],
    }).compile();

    service = module.get<ScoringService>(ScoringService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('calculateEvaluatorScore', () => {
    it('should calculate weighted score correctly with all perfect scores', () => {
      const scores = {
        problemClarity: 5,
        solutionFeasibility: 5,
        marketPotential: 5,
        teamCapacity: 5,
      };

      const result = service.calculateEvaluatorScore(scores);

      // All 5s with any weight distribution should equal 5
      expect(result).toBe(5);
    });

    it('should calculate weighted score correctly with mixed scores', () => {
      const scores = {
        problemClarity: 4, // 25% weight = 1.0
        solutionFeasibility: 3, // 25% weight = 0.75
        marketPotential: 5, // 30% weight = 1.5
        teamCapacity: 2, // 20% weight = 0.4
      };

      const result = service.calculateEvaluatorScore(scores);

      // Expected: 4*0.25 + 3*0.25 + 5*0.30 + 2*0.20 = 1.0 + 0.75 + 1.5 + 0.4 = 3.65
      expect(result).toBe(3.65);
    });

    it('should calculate weighted score correctly with zeros', () => {
      const scores = {
        problemClarity: 0,
        solutionFeasibility: 0,
        marketPotential: 0,
        teamCapacity: 0,
      };

      const result = service.calculateEvaluatorScore(scores);

      expect(result).toBe(0);
    });

    it('should round to 2 decimal places', () => {
      const scores = {
        problemClarity: 4.333,
        solutionFeasibility: 3.666,
        marketPotential: 4.777,
        teamCapacity: 3.222,
      };

      const result = service.calculateEvaluatorScore(scores);

      // Expected: 4.333*0.25 + 3.666*0.25 + 4.777*0.30 + 3.222*0.20 = 1.083 + 0.917 + 1.433 + 0.644 = 4.077 rounded to 4.08
      expect(result).toBeCloseTo(4.08, 2);
      expect(result.toString().split('.')[1]?.length || 0).toBeLessThanOrEqual(2);
    });

    it('should properly weight market potential higher (30%)', () => {
      const scores1 = {
        problemClarity: 5,
        solutionFeasibility: 5,
        marketPotential: 5,
        teamCapacity: 0,
      };

      const scores2 = {
        problemClarity: 5,
        solutionFeasibility: 5,
        marketPotential: 0,
        teamCapacity: 5,
      };

      const result1 = service.calculateEvaluatorScore(scores1);
      const result2 = service.calculateEvaluatorScore(scores2);

      // scores1 should be higher because marketPotential (30%) is weighted more than teamCapacity (20%)
      expect(result1).toBeGreaterThan(result2);
    });
  });

  describe('calculateApplicationFinalScore', () => {
    it('should calculate average of multiple evaluator scores correctly', () => {
      const evaluatorScores = [4.5, 3.8, 4.2];

      const result = service.calculateApplicationFinalScore(evaluatorScores);

      // Expected: (4.5 + 3.8 + 4.2) / 3 = 12.5 / 3 = 4.17 (rounded)
      expect(result).toBe(4.17);
    });

    it('should return 0 for empty evaluator scores array', () => {
      const evaluatorScores: number[] = [];

      const result = service.calculateApplicationFinalScore(evaluatorScores);

      expect(result).toBe(0);
    });

    it('should return the same score for single evaluator', () => {
      const evaluatorScores = [3.75];

      const result = service.calculateApplicationFinalScore(evaluatorScores);

      expect(result).toBe(3.75);
    });

    it('should round to 2 decimal places', () => {
      const evaluatorScores = [4.333, 3.666, 4.777];

      const result = service.calculateApplicationFinalScore(evaluatorScores);

      // Check that result has at most 2 decimal places
      expect(result.toString().split('.')[1]?.length || 0).toBeLessThanOrEqual(2);
    });

    it('should handle many evaluations correctly', () => {
      const evaluatorScores = [5.0, 4.5, 4.0, 3.5, 4.8, 4.2, 3.9, 4.6, 4.1, 4.4];

      const result = service.calculateApplicationFinalScore(evaluatorScores);

      // Expected: 43 / 10 = 4.3
      expect(result).toBe(4.3);
    });
  });

  describe('calculatePerCriterionAverages', () => {
    it('should calculate averages for each criterion correctly', () => {
      const evaluations = [
        {
          problemClarity: 5,
          solutionFeasibility: 4,
          marketPotential: 3,
          teamCapacity: 4,
        },
        {
          problemClarity: 3,
          solutionFeasibility: 4,
          marketPotential: 5,
          teamCapacity: 2,
        },
        {
          problemClarity: 4,
          solutionFeasibility: 5,
          marketPotential: 4,
          teamCapacity: 3,
        },
      ];

      const result = service.calculatePerCriterionAverages(evaluations);

      expect(result.problemClarity).toBe(4); // (5+3+4)/3 = 4
      expect(result.solutionFeasibility).toBe(4.33); // (4+4+5)/3 = 4.33
      expect(result.marketPotential).toBe(4); // (3+5+4)/3 = 4
      expect(result.teamCapacity).toBe(3); // (4+2+3)/3 = 3
    });

    it('should return zeros for empty evaluations array', () => {
      const evaluations: any[] = [];

      const result = service.calculatePerCriterionAverages(evaluations);

      expect(result.problemClarity).toBe(0);
      expect(result.solutionFeasibility).toBe(0);
      expect(result.marketPotential).toBe(0);
      expect(result.teamCapacity).toBe(0);
    });

    it('should round each criterion to 2 decimal places', () => {
      const evaluations = [
        {
          problemClarity: 4.333,
          solutionFeasibility: 3.666,
          marketPotential: 4.777,
          teamCapacity: 3.222,
        },
        {
          problemClarity: 3.111,
          solutionFeasibility: 4.444,
          marketPotential: 3.555,
          teamCapacity: 4.888,
        },
      ];

      const result = service.calculatePerCriterionAverages(evaluations);

      // Check that each result has at most 2 decimal places
      Object.values(result).forEach((value) => {
        expect(value.toString().split('.')[1]?.length || 0).toBeLessThanOrEqual(2);
      });
    });
  });

  describe('getWeights', () => {
    it('should return the correct weight configuration', () => {
      const weights = service.getWeights();

      expect(weights).toEqual({
        problemClarity: 0.25,
        solutionFeasibility: 0.25,
        marketPotential: 0.30,
        teamCapacity: 0.20,
      });
    });

    it('should sum to 1.0 (100%)', () => {
      const weights = service.getWeights();

      const sum = Object.values(weights).reduce((acc, val) => acc + val, 0);

      expect(sum).toBeCloseTo(1.0, 10);
    });
  });
});
