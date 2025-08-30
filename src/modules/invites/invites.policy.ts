import { ExecutionContext, Injectable } from '@nestjs/common';
import {
  BasePolicy,
  TAppAbility,
  TAuthzUserWithOptionalMembership,
} from 'src/common';
import { TInvite } from './types';
import { AbilityBuilder, subject as caslSubject } from '@casl/ability';
import { MemberService } from '../members/members.service';
import { Reflector } from '@nestjs/core';
import { InvitesService } from './invites.service';
import { Request } from 'express';
import { createPrismaAbility, Model } from '@casl/prisma';
import { MEMBER_ROLE } from '../member-roles/constants';
import { USER_ROLE } from '../user-roles/constants';
import { INVITE } from './constants';

@Injectable()
export class InvitePolicy extends BasePolicy {
  constructor(
    protected readonly membersService: MemberService,
    protected readonly reflector: Reflector,
    private readonly invitesService: InvitesService,
  ) {
    super(membersService, reflector);
  }
  async can(ctx: ExecutionContext): Promise<boolean> {
    const user = await this.getUserWithOptionalMembership(ctx);

    const {
      info: { action, subject, field },
      options: { skepTarget, accBy },
    } = this.getMetadata(ctx);

    const ability = this.defineAbilityFor(user);

    // if need accessableBy query, check to inject it in request
    if (accBy) this.accBy(ctx, ability, 'Invite');

    if (!skepTarget) {
      if (this.isNeedTarget(ability, action, subject, field)) {
        const target = await this.getTarget(ctx);
        return ability.can(
          action,
          caslSubject(subject, target as Model<TInvite, 'Invite'>),
          field,
        );
      } else return ability.can(action, subject, field);
    } else {
      return ability.can(action, subject, field);
    }
  }
  defineAbilityFor(user: TAuthzUserWithOptionalMembership): TAppAbility {
    const { can, build, cannot } = new AbilityBuilder<TAppAbility>(
      createPrismaAbility,
    );
    const { role: userRole } = user;

    // for root
    if (userRole == USER_ROLE.ROLE.VALUES.R0) {
      can('manage', 'Invite');
    }
    // for user
    if (userRole == USER_ROLE.ROLE.VALUES.R1) {
      can('read', 'Invite', {
        inviteeId: user.id,
        inviteState: { is: { value: INVITE.STATE.VALUES.V0 } },
      });
      can('update', 'Invite', ['state'], {
        inviteeId: user.id,
        inviteState: { is: { value: INVITE.STATE.VALUES.V0 } },
      });
    }

    if (!user.member) return build();

    const {
      member: { role: memberRole },
    } = user;

    // for membership
    if (memberRole == MEMBER_ROLE.ROLE.VALUES.R0) {
      // for manager member
      can('create', 'Invite');
      can('update', 'Invite', ['data'], { projectId: user.member.projectId });
      can('delete', 'Invite', { projectId: user.member.projectId });
      can('read', 'Invite', { projectId: user.member.projectId });
    }

    // for editor member
    if (memberRole == MEMBER_ROLE.ROLE.VALUES.R1) {
      cannot('manage', 'Invite');
    }

    return build();
  }

  async getTarget(ctx: ExecutionContext): Promise<TInvite> {
    const req = ctx.switchToHttp().getRequest<Request>();
    const inviteId = req.params.inviteId;
    if (!inviteId) throw new Error('on info about target');

    return await this.invitesService.getInviteByInviteIdWithState(inviteId);
  }
}
