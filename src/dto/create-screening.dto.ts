import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { ScreeningStatus } from '../schemas/screening.schema';

export class CreateScreeningDto {
  @ApiProperty({ enum: ScreeningStatus, example: ScreeningStatus.APPROVED })
  @IsNotEmpty()
  @IsEnum(ScreeningStatus)
  status: ScreeningStatus;

  @ApiProperty({ example: 'Application meets all requirements' })
  @IsNotEmpty()
  @IsString()
  comment: string;

  @ApiProperty({ example: 'screener-001' })
  @IsNotEmpty()
  @IsString()
  screenerId: string;
}
