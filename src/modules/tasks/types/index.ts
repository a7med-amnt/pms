import { Prisma, Task as TPrismaTask } from '@prisma/client';
import { CreateTaskDto, UpdateTaskDto } from '../tasks.dto';
import { IResponse } from 'src/common';
import { TTaskState } from 'src/modules/task-states/types';

export type TTask = TPrismaTask;

export type TRepoOptions = {
  where?: Prisma.TaskWhereInput;
};

export type TServiceOptions = {
  repo?: TRepoOptions;
};

export type TModelTaskRepoCreateIn = {
  name: TTask['name'];
  description: TTask['description'];
  taskStateId: TTask['taskStateId'];
  projectId: TTask['projectId'];
  creatorId: TTask['creatorId'];
};

export type TModelTaskRepoUpdateIn = {
  name?: TTask['name'];
  description?: TTask['description'];
  state?: TTaskState['value'];
  assigneeId?: TTask['assigneeId'];
};

export type TModelTaskServiceCreateIn = {
  name: TTask['name'];
  description: TTask['description'];
  projectId: TTask['projectId'];
  creatorId: TTask['creatorId'];
};

export type TModelTask = Promise<TTask>;
export type TModelTasks = Promise<TTask[]>;

export type TDtoTask = Promise<IResponse<TTask>>;
export type TDtoTasks = Promise<IResponse<TTask[]>>;

export interface ITaskRepo {
  create(data: TModelTaskRepoCreateIn): TModelTask;
  updateById(taskId: TTask['id'], data: TModelTaskRepoUpdateIn): TModelTask;
  deleteById(taskId: TTask['id']): TModelTask;
  getById(taskId: TTask['id'], options: TRepoOptions): TModelTask;
  getByProjectId(
    projectId: TTask['projectId'],
    options: TRepoOptions,
  ): TModelTasks;
  getByMemberId(
    memberId: TTask['assigneeId'],
    options: TRepoOptions,
  ): TModelTasks;
}

export interface ITaskService {
  create(data: TModelTaskServiceCreateIn): TModelTask;
  update(taskId: TTask['id'], data: UpdateTaskDto): TModelTask;
  deleteById(taskId: TTask['id']): TModelTask;
  getById(taskId: TTask['id'], options: TServiceOptions): TModelTask;
  getByProjectId(
    projectId: TTask['projectId'],
    options: TServiceOptions,
  ): TModelTasks;
  getByMemberId(
    memberId: TTask['assigneeId'],
    options: TServiceOptions,
  ): TModelTasks;
}

export interface ITaskController {
  create(
    data: CreateTaskDto,
    projectId: TTask['projectId'],
    creatorId: TTask['creatorId'],
  ): TDtoTask;

  update(data: UpdateTaskDto, taskId: TTask['id']);
  deleteById(taskId: TTask['id']): TDtoTask;
  getById(taskId: TTask['id'], accBy: Prisma.TaskWhereInput): TDtoTask;
  getByProjectId(
    projectId: TTask['projectId'],
    accBy: Prisma.TaskWhereInput,
  ): TDtoTasks;
  getByMemberId(
    memberId: TTask['assigneeId'],
    accBy: Prisma.TaskWhereInput,
  ): TDtoTasks;
}
