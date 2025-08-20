import { Injectable } from '@nestjs/common';
import { ITaskStateService, TModelTaskStateOut, TTaskState } from './types';
import { TaskStatesRepo } from './task-states.repo';

@Injectable()
export class TaskStatesService implements ITaskStateService {
  constructor(private readonly repo: TaskStatesRepo) {}
  async getByValue(value: TTaskState['value']): TModelTaskStateOut {
    return this.repo.getByValue(value);
  }
}
