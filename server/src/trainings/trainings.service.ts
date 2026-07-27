import { Injectable, OnApplicationBootstrap } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import type { Model, QueryFilter } from "mongoose";
import type { TrainingQueryDto } from "./dto/training-query.dto";
import {
  Training,
  type TrainingDocument,
} from "./training.schema";
import { createTrainingSeed } from "./training.seed";

@Injectable()
export class TrainingsService implements OnApplicationBootstrap {
  constructor(
    @InjectModel(Training.name)
    private readonly trainingModel: Model<TrainingDocument>,
  ) {}

  async onApplicationBootstrap() {
    const hasTrainings = await this.trainingModel.exists({});

    if (!hasTrainings) {
      await this.trainingModel.insertMany(createTrainingSeed());
    }
  }

  async findAll(query: TrainingQueryDto) {
    const filter: QueryFilter<Training> = {};

    if (query.from || query.to) {
      filter.date = {};
      if (query.from) filter.date.$gte = query.from;
      if (query.to) filter.date.$lte = query.to;
    }

    if (query.city) filter.city = query.city;
    if (query.level) filter.level = query.level;
    if (query.club) filter.club = query.club;

    const trainings = await this.trainingModel
      .find(filter)
      .sort({ date: 1, time: 1 })
      .lean()
      .exec();

    return trainings.map(({ _id, ...training }) => {
      const { seedKey, ...publicTraining } = training;
      void seedKey;

      return {
        ...publicTraining,
        id: _id.toString(),
      };
    });
  }
}
