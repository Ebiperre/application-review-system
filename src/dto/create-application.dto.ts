import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateApplicationDto {
  @ApiProperty({ example: 'John Doe', description: 'Full name of the applicant' })
  @IsNotEmpty()
  @IsString()
  fullName: string;

  @ApiProperty({ example: 'john.doe@example.com', description: 'Email address of the applicant' })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Innovation Accelerator 2025', description: 'Program name' })
  @IsNotEmpty()
  @IsString()
  programName: string;

  @ApiProperty({ example: 'What problem are you solving?', description: 'Answer to question 1' })
  @IsNotEmpty()
  @IsString()
  question1: string;

  @ApiProperty({ example: 'What is your proposed solution?', description: 'Answer to question 2' })
  @IsNotEmpty()
  @IsString()
  question2: string;

  @ApiProperty({ example: 'Who is your target market?', description: 'Answer to question 3' })
  @IsNotEmpty()
  @IsString()
  question3: string;
}
