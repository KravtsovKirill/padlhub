import { Controller, Get, Query } from "@nestjs/common";
import { TrainingQueryDto } from "./dto/training-query.dto";
import { TrainingsService } from "./trainings.service";

@Controller("trainings")
export class TrainingsController {
  constructor(private readonly trainingsService: TrainingsService) {}

  @Get()
  findAll(@Query() query: TrainingQueryDto) {
    return this.trainingsService.findAll(query);
  }
}
