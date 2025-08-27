import { Injectable } from '@nestjs/common';
import { IMemberService } from './types/interfaces';
import {
  ModelMemberOut,
  Member,
  ModelMembersOut,
  TModelMemberWithRoleOut,
} from './types/entities';
import { MemberRepo } from './members.repo';
import { UpdateMemberDto } from './members.dto';
import { MemberRolesService } from '../member-roles/member-roles.service';
import { MEMBER } from './constants';
import { Prisma } from '@prisma/client';

@Injectable()
export class MemberService implements IMemberService {
  constructor(
    private readonly repo: MemberRepo,
    private readonly memberRolesService: MemberRolesService,
  ) {}

  async update(
    data: UpdateMemberDto,
    memberId: Member['id'],
    projectId: Member['projectId'],
  ): ModelMemberOut {
    const memberRole = await this.memberRolesService.getByRole(
      'role' in data && data.role !== undefined ? data.role : MEMBER.ROLES.R1,
    );
    return await this.repo.update(
      { roleId: memberRole.id },
      memberId,
      projectId,
    );
  }

  async delete(
    memberId: Member['id'],
    projectId: Member['projectId'],
  ): ModelMemberOut {
    return await this.delete(memberId, projectId);
  }

  async getMember(
    memberId: Member['id'],
    ops?: { accBy: Prisma.MemberWhereInput },
  ): ModelMemberOut {
    return await this.repo.getMember(memberId, ops);
  }

  async getMembersForProject(
    projectId: Member['projectId'],
    ops?: { accBy: Prisma.MemberWhereInput },
  ): ModelMembersOut {
    return await this.repo.getMembersForProject(projectId, ops);
  }

  async getMemberByInviteeIdAndProjectId(
    inviteeId: Member['inviteeId'],
    projectId: Member['projectId'],
  ): ModelMemberOut {
    return await this.repo.getMemberByInviteeIdAndProjectId(
      inviteeId,
      projectId,
    );
  }

  async getMemberByUserIdAndProjectIdWithRole(
    inviteeId: Member['inviteeId'],
    projectId: Member['projectId'],
  ): TModelMemberWithRoleOut {
    return await this.repo.getMemberByUserIdAndProjectIdWithRole(
      inviteeId,
      projectId,
    );
  }
}
