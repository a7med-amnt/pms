import { ExtractSubjectType } from '@casl/ability';
import { accessibleBy } from '@casl/prisma';
import { ExecutionContext } from '@nestjs/common';
import {
  IPolicyService,
  POLICIES_METADATA_KEY,
  TActions,
  TAppAbility,
  TAppSubjects,
  TAuthzUserWithMembership,
  TAuthzUserWithOptionalMembership,
  TPoliciesMetadata,
} from 'src/common';
import { Request } from 'express';
import { Reflector } from '@nestjs/core';
import { MemberService } from 'src/modules/members/members.service';

export abstract class BasePolicy implements IPolicyService {
  constructor(
    protected readonly membersService: MemberService,
    protected readonly reflector: Reflector,
  ) {}

  abstract can(ctx: ExecutionContext): Promise<boolean>;

  // method to initialize session
  abstract defineAbilityFor(user: TAuthzUserWithMembership): TAppAbility;

  async getUserWithMembership(
    ctx: ExecutionContext,
  ): Promise<TAuthzUserWithMembership> {
    const req = ctx.switchToHttp().getRequest<Request>();
    const user = req.user as TAuthzUserWithMembership;
    const userId = (req.user as TAuthzUserWithMembership).id;
    const projectId = req.params.projectId;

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

  async getUserWithOptionalMembership(
    ctx: ExecutionContext,
  ): Promise<TAuthzUserWithOptionalMembership> {
    const req = ctx.switchToHttp().getRequest<Request>();
    const user = req.user as TAuthzUserWithMembership;
    const userId = (req.user as TAuthzUserWithMembership).id;
    const projectId = req.params.projectId;

    if (!projectId)
      return {
        ...user,
      };

    try {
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
    } catch (error) {
      console.error(error);
      return {
        ...user,
      };
    }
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

  abstract getTarget(ctx: ExecutionContext): unknown;

  accBy(
    ctx: ExecutionContext,
    ability: TAppAbility,
    subject: ExtractSubjectType<TAppSubjects>,
  ) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    ctx.switchToHttp().getRequest().accBy = accessibleBy(ability)[subject];
  }
}
