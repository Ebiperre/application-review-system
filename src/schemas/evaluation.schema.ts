import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type EvaluationDocument = Evaluation & Document;

@Schema({ timestamps: true })
export class Evaluation {
  @Prop({ required: true })
  applicationId: string;

  @Prop({ required: true, min: 0, max: 5 })
  problemClarity: number;

  @Prop({ required: true, min: 0, max: 5 })
  solutionFeasibility: number;

  @Prop({ required: true, min: 0, max: 5 })
  marketPotential: number;

  @Prop({ required: true, min: 0, max: 5 })
  teamCapacity: number;

  @Prop({ required: true })
  comment: string;

  @Prop({ required: true })
  evaluatorId: string;

  @Prop({ required: true })
  finalScore: number;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const EvaluationSchema = SchemaFactory.createForClass(Evaluation);

// Index for faster lookups
EvaluationSchema.index({ applicationId: 1 });
