import {
  AbilityBuilder,
  ExtractSubjectType,
  subject as caslSubject,
} from '@casl/ability';
import { accessibleBy, createPrismaAbility, Model } from '@casl/prisma';
import { ExecutionContext, Injectable } from '@nestjs/common';
import {
  IPolicyService,
  POLICIES_METADATA_KEY,
  TAuthzUserWithMembership,
  TPoliciesMetadata,
} from 'src/common';
import { TActions, TAppAbility, TAppSubjects } from '../../common/types/auth';
import { USER_ROLE } from '../user-roles/constants';
import { MEMBER_ROLE } from '../member-roles/constants';
import { MemberService } from '../members/members.service';
import { Request } from 'express';
import { Reflector } from '@nestjs/core';
import { ProjectsService } from './projects.service';
import { TProject } from './types/entities';

type TAuthzUserWithMembershipOfProject = Pick<
  TAuthzUserWithMembership,
  'id' | 'role'
> &
  Partial<Pick<TAuthzUserWithMembership, 'member'>>;

@Injectable()
export class ProjectsPolicy implements IPolicyService {
  constructor(
    private readonly membersService: MemberService,
    private readonly reflector: Reflector,
    private readonly projectService: ProjectsService,
  ) {}

  async can(ctx: ExecutionContext): Promise<boolean> {
    const user = await this.getUserWithMembership(ctx);

    const {
      info: { action, subject, field },
      options: { skepTarget, accBy },
    } = this.getMetadata(ctx);

    const ability = this.defineAbilityFor(user);

    // is need accessableBy query, check to inject it in request
    if (accBy) this.accBy(ctx, ability);

    if (!skepTarget) {
      if (this.isNeedTarget(ability, action, subject, field)) {
        const target = await this.getTarget(ctx);
        return ability.can(
          action,
          caslSubject(subject, target as Model<TProject, 'Project'>),
          field,
        );
      } else return ability.can(action, subject, field);
    } else {
      return ability.can(action, subject, field);
    }
  }

  // method to initialize session
  defineAbilityFor(user: TAuthzUserWithMembershipOfProject) {
    const { can, build } = new AbilityBuilder<TAppAbility>(createPrismaAbility);
    const { role: userRole } = user;

    // for root
    if (userRole == USER_ROLE.ROLE.VALUES.R0) {
      can('manage', 'all');
    }

    // for user
    if (userRole == USER_ROLE.ROLE.VALUES.R1) {
      can('create', 'Projcet');
      can('read', 'Projcet', { members: { some: { inviteeId: user.id } } });
    }

    // check membership
    if (!user.member) {
      return build();
    }

    const {
      member: { role: memberRole, projectId },
    } = user;

    // for member with manager
    if (memberRole == MEMBER_ROLE.ROLE.VALUES.R0) {
      // can('read', 'Projcet', { id: projectId });
      can('delete', 'Projcet', { id: projectId });
      can('update', 'Projcet', { id: projectId });
    }

    // for member with editor
    if (memberRole == MEMBER_ROLE.ROLE.VALUES.R1) {
      // can('read', 'Projcet', { id: projectId });
    }

    return build();
  }

  async getUserWithMembership(
    ctx: ExecutionContext,
  ): Promise<TAuthzUserWithMembershipOfProject> {
    const req = ctx.switchToHttp().getRequest<Request>();
    const user = req.user as TAuthzUserWithMembershipOfProject;
    const userId = (req.user as TAuthzUserWithMembershipOfProject).id;
    const projectId = req.params.projectId;

    if (!projectId)
      return {
        ...user,
      };

    const member =
      await this.membersService.getMemberByUserIdAndProjectIdWithRole(
        userId,
        projectId,
      );

    return {
      ...user,
      member: {
        id: member.id,
        role: member.role.value,
        projectId: member.projectId,
      },
    };
  }

  getMetadata(ctx: ExecutionContext): TPoliciesMetadata | never {
    const meta = this.reflector.getAllAndOverride<TPoliciesMetadata>(
      POLICIES_METADATA_KEY,
      [ctx.getHandler(), ctx.getClass()],
    );

    if (meta) return meta;
    else throw new Error('no ploicies metadata found');
  }

  isNeedTarget(
    ability: TAppAbility,
    action: TActions,
    subject: ExtractSubjectType<TAppSubjects>,
    field?: string,
  ): boolean {
    return ability
      .rulesFor(action, subject, field)
      .some((rule) => rule.conditions);
  }

  async getTarget(ctx: ExecutionContext): Promise<TProject> {
    const req = ctx.switchToHttp().getRequest<Request>();
    const projectId = req.params.projectId;
    if (!projectId) throw new Error('on info about target');

    return await this.projectService.getById(projectId);
  }

  accBy(
    ctx: ExecutionContext,
    ability: TAppAbility,
    subject: ExtractSubjectType<TAppSubjects> = 'Projcet',
  ) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    ctx.switchToHttp().getRequest().accBy = accessibleBy(ability)[subject];
  }
}
