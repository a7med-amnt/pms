import { TaskState as TPrismaTaskState } from '@prisma/client';

// entities
export type TTaskState = TPrismaTaskState;
export type TModelTaskStateOut = Promise<TTaskState>;

// interfaces
export interface ITaskStateRepo {
  getByValue(value: TTaskState['value']): TModelTaskStateOut;
}

export interface ITaskStateService {
  getByValue(value: TTaskState['value']): TModelTaskStateOut;
}
