import { Module } from '@nestjs/common';
import { TaskStatesService } from './task-states.service';
import { TaskStatesRepo } from './task-states.repo';

@Module({
  providers: [TaskStatesService, TaskStatesRepo],
  exports: [TaskStatesService],
})
export class TaskStatesModule {}
