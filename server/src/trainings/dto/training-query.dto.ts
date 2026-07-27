import {
  IsIn,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from "class-validator";
import { cities, levels } from "../training.schema";

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

export class TrainingQueryDto {
  @IsOptional()
  @Matches(datePattern)
  from?: string;

  @IsOptional()
  @Matches(datePattern)
  to?: string;

  @IsOptional()
  @IsIn(cities)
  city?: (typeof cities)[number];

  @IsOptional()
  @IsIn(levels)
  level?: (typeof levels)[number];

  @IsOptional()
  @IsString()
  @MaxLength(100)
  club?: string;
}
