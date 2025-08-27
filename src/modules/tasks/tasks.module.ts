import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { GetMemberMiddleware } from 'src/common';
import { TasksRepo } from './tasks.repo';
import { TaskStatesModule } from '../task-states/task-states.module';
import { MemberModule } from '../members/members.module';
import { TasksPolicy } from './tasks.policy';

@Module({
  imports: [TaskStatesModule, MemberModule],
  providers: [TasksService, TasksRepo, TasksPolicy],
  controllers: [TasksController],
})
export class TasksModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(GetMemberMiddleware)
      .forRoutes({ method: RequestMethod.POST, path: 'tasks' });
  }
}
