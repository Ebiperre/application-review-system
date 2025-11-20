import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Max, Min } from 'class-validator';

export class CreateEvaluationDto {
  @ApiProperty({ example: 4.5, minimum: 0, maximum: 5, description: 'Problem clarity score (0-5)' })
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  @Max(5)
  problemClarity: number;

  @ApiProperty({ example: 4.0, minimum: 0, maximum: 5, description: 'Solution feasibility score (0-5)' })
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  @Max(5)
  solutionFeasibility: number;

  @ApiProperty({ example: 3.5, minimum: 0, maximum: 5, description: 'Market potential score (0-5)' })
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  @Max(5)
  marketPotential: number;

  @ApiProperty({ example: 4.0, minimum: 0, maximum: 5, description: 'Team capacity score (0-5)' })
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  @Max(5)
  teamCapacity: number;

  @ApiProperty({ example: 'Strong application with clear market fit' })
  @IsNotEmpty()
  @IsString()
  comment: string;

  @ApiProperty({ example: 'evaluator-001' })
  @IsNotEmpty()
  @IsString()
  evaluatorId: string;
}
