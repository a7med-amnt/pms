import { Module } from '@nestjs/common';
import { TaskStatesService } from './task-states.service';

@Module({
  providers: [TaskStatesService]
})
export class TaskStatesModule {}
