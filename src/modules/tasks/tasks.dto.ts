import {
  IsIn,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
} from 'class-validator';
import { TTask } from './types';
import { TTaskState } from '../task-states/types';
import { TASK } from './constants';

export class CreateTaskDto {
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  name: TTask['name'];

  @IsString()
  @MinLength(2)
  @MaxLength(200)
  @IsOptional()
  description: TTask['description'];
}

export class UpdateTaskDto {
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  @IsOptional()
  name?: TTask['name'];

  @IsString()
  @MinLength(2)
  @MaxLength(200)
  @IsOptional()
  description?: TTask['description'];

  @IsUUID()
  @IsOptional()
  assigneeId?: TTask['assigneeId'];

  @IsIn([TASK.STATE.VALUES.V1, TASK.STATE.VALUES.V2])
  @IsOptional()
  state?: TTaskState['value'];
}
