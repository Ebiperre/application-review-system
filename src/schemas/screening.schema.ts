import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ScreeningDocument = Screening & Document;

export enum ScreeningStatus {
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  NEEDS_CLARIFICATION = 'NEEDS_CLARIFICATION',
}

@Schema({ timestamps: true })
export class Screening {
  @Prop({ required: true })
  applicationId: string;

  @Prop({ required: true, enum: ScreeningStatus })
  status: ScreeningStatus;

  @Prop({ required: true })
  comment: string;

  @Prop({ required: true })
  screenerId: string;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const ScreeningSchema = SchemaFactory.createForClass(Screening);

// Index for faster lookups
ScreeningSchema.index({ applicationId: 1 });
