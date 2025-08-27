import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { TasksPolicy } from './tasks.policy';

@Injectable()
export class TasksGuard implements CanActivate {
  constructor(private readonly policy: TasksPolicy) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    return await this.policy.can(context);
  }
}
