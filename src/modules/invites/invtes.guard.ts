import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { InvitePolicy } from './invites.policy';

@Injectable()
export class InvitesGuard implements CanActivate {
  constructor(private readonly policy: InvitePolicy) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    return await this.policy.can(context);
  }
}
