import { Injectable } from '@nestjs/common';
import {
  ITaskService,
  TModelTask,
  TModelTasks,
  TModelTaskServiceCreateIn,
  TServiceOptions,
  TTask,
} from './types';
import { UpdateTaskDto } from './tasks.dto';
import { TasksRepo } from './tasks.repo';
import { I18nService } from 'nestjs-i18n';
import { TaskStatesService } from '../task-states/task-states.service';
import { TASK } from './constants';

@Injectable()
export class TasksService implements ITaskService {
  constructor(
    private readonly repo: TasksRepo,
    private readonly i18n: I18nService,
    private readonly taskStatesService: TaskStatesService,
  ) {}

  async create(data: TModelTaskServiceCreateIn): TModelTask {
    // get default state
    const state = await this.taskStatesService.getByValue(TASK.STATE.VALUES.V0);

    return await this.repo.create({ ...data, taskStateId: state.id });
  }

  async update(taskId: TTask['id'], data: UpdateTaskDto): TModelTask {
    return await this.repo.updateById(taskId, data);
  }

  async deleteById(taskId: TTask['id']): TModelTask {
    return await this.repo.deleteById(taskId);
  }

  async getById(
    taskId: TTask['id'],
    options: TServiceOptions = { repo: {} },
  ): TModelTask {
    return await this.repo.getById(taskId, options.repo);
  }

  async getByProjectId(
    projectId: TTask['projectId'],
    options: TServiceOptions,
  ): TModelTasks {
    return await this.repo.getByProjectId(projectId, options.repo);
  }

  async getByMemberId(
    memberId: TTask['assigneeId'],
    options: TServiceOptions,
  ): TModelTasks {
    return await this.repo.getByMemberId(memberId, options.repo);
  }
}
