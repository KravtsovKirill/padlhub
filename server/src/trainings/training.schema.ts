import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type TrainingDocument = HydratedDocument<Training>;

export const cities = ["Москва", "Санкт-Петербург"] as const;
export const levels = ["С нуля", "Начальный"] as const;

@Schema({
  collection: "trainings",
  versionKey: false,
})
export class Training {
  @Prop({ required: true, unique: true, index: true })
  seedKey: string;

  @Prop({ required: true, index: true })
  date: string;

  @Prop({ required: true })
  time: string;

  @Prop({ required: true, min: 1 })
  durationMinutes: number;

  @Prop({ required: true })
  club: string;

  @Prop({ required: true })
  address: string;

  @Prop({ required: true, type: String, enum: cities, index: true })
  city: (typeof cities)[number];

  @Prop({ required: true })
  coach: string;

  @Prop({ required: true })
  initials: string;

  @Prop({ required: true, type: String, enum: levels, index: true })
  level: (typeof levels)[number];

  @Prop({ required: true, min: 0, max: 4 })
  spots: number;

  @Prop({ required: true, min: 1 })
  capacity: number;

  @Prop({ required: true })
  court: string;
}

export const TrainingSchema = SchemaFactory.createForClass(Training);
TrainingSchema.index({ date: 1, time: 1 });
