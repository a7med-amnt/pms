import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { MembersPolicy } from './members.policy';

@Injectable()
export class MembersGuard implements CanActivate {
  constructor(private readonly policy: MembersPolicy) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    return await this.policy.can(context);
  }
}
