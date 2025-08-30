import { ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import {
  BasePolicy,
  TAppAbility,
  TAuthzUser,
  TAuthzUserWithMembership,
} from 'src/common';
import { MemberService } from './members.service';
import { AbilityBuilder, subject as caslSubject } from '@casl/ability';
import { Member } from './types/entities';
import { createPrismaAbility, Model } from '@casl/prisma';
import { USER_ROLE } from '../user-roles/constants';
import { MEMBER_ROLE } from '../member-roles/constants';
import { Request } from 'express';

@Injectable()
export class MembersPolicy extends BasePolicy {
  constructor(
    protected readonly membersService: MemberService,
    protected readonly reflector: Reflector,
  ) {
    super(membersService, reflector);
  }

  async can(ctx: ExecutionContext): Promise<boolean> {
    const user = await this.getUserWithMembership(ctx);

    const {
      info: { action, subject, field },
      options: { skepTarget, accBy },
    } = this.getMetadata(ctx);

    const ability = this.defineAbilityFor(user);

    // if need accessableBy query, check to inject it in request
    if (accBy) this.accBy(ctx, ability, 'Member');

    if (!skepTarget) {
      if (this.isNeedTarget(ability, action, subject, field)) {
        const target = await this.getTarget(ctx);
        return ability.can(
          action,
          caslSubject(subject, target as Model<Member, 'Member'>),
          field,
        );
      } else return ability.can(action, subject, field);
    } else {
      return ability.can(action, subject, field);
    }
  }

  defineAbilityFor(user: TAuthzUserWithMembership): TAppAbility {
    const { can, build } = new AbilityBuilder<TAppAbility>(createPrismaAbility);

    const {
      role: userRole,
      member: { role: memberRole },
    } = user;

    // for root
    if (userRole == USER_ROLE.ROLE.VALUES.R0) {
      can('manage', 'all');
    }

    // for membership
    // for manager member
    if (memberRole == MEMBER_ROLE.ROLE.VALUES.R0) {
      can('update', 'Member', { projectId: user.member.projectId });
      can('delete', 'Member', { projectId: user.member.projectId });
      can('read', 'Member', { projectId: user.member.projectId });
    }

    // for editor member
    if (memberRole == MEMBER_ROLE.ROLE.VALUES.R1) {
      can('read', 'Member', { projectId: user.member.projectId });
    }

    return build();
  }

  async getTarget(ctx: ExecutionContext): Promise<Member> {
    const req = ctx.switchToHttp().getRequest<Request>();
    const projectId = req.params.projectId;
    const userId = (req.user as TAuthzUser).id;
    if (!userId || !projectId) throw new Error('on info about target');

    return await this.membersService.getMemberByInviteeIdAndProjectId(
      userId,
      projectId,
    );
  }
}
