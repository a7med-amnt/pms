import { Injectable } from '@nestjs/common';
import { IMemberService } from './types/interfaces';
import { ModelMemberOut, Member, ModelMembersOut } from './types/entities';
import { MemberRepo } from './members.repo';
import { CreateMemberDto, UpdateMemberDto } from './members.dto';
import { MemberRolesService } from '../member-roles/member-roles.service';
import { MEMBER } from './constants';

@Injectable()
export class MemberService implements IMemberService {
  constructor(
    private readonly repo: MemberRepo,
    private readonly memberRolesService: MemberRolesService,
  ) {}

  async create(data: CreateMemberDto & { userId: string }): ModelMemberOut {
    const memberRole = await this.memberRolesService.getByRole(
      'role' in data && data.role !== undefined
        ? data.role
        : MEMBER.ROLES.EDITOR,
    );
    const member = await this.getMemberByInviteeIdAndProjectId(
      data.userId,
      data.projectId,
    );

    return await this.repo.create({
      roleId: memberRole.id,
      projectId: data.projectId,
      inviteeId: data.inviteeId,
      inviterId: member.id,
    });
  }

  async update(data: UpdateMemberDto, memberId: Member['id']): ModelMemberOut {
    const memberRole = await this.memberRolesService.getByRole(
      'role' in data && data.role !== undefined
        ? data.role
        : MEMBER.ROLES.EDITOR,
    );
    return await this.repo.update({ roleId: memberRole.id }, memberId);
  }

  async delete(memberId: Member['id']): ModelMemberOut {
    return await this.delete(memberId);
  }

  async getMember(memberId: Member['id']): ModelMemberOut {
    return await this.repo.getMember(memberId);
  }

  async getMembersForProject(projectId: Member['projectId']): ModelMembersOut {
    return await this.repo.getMembersForProject(projectId);
  }

  async getMemberByInviteeIdAndProjectId<Role extends boolean = false>(
    inviteeId: Member['inviteeId'],
    projectId: Member['projectId'],
  ): ModelMemberOut<Role> {
    return await this.repo.getMemberByInviteeIdAndProjectId(
      inviteeId,
      projectId,
    );
  }
}
