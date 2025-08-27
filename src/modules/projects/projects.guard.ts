import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { ProjectsPolicy } from './projects.policy';

@Injectable()
export class ProjectsGuard implements CanActivate {
  constructor(private readonly policy: ProjectsPolicy) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    return await this.policy.can(context);
  }
}
