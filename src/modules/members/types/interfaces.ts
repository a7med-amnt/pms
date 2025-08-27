import { Prisma } from '@prisma/client';
import { UpdateMemberDto } from '../members.dto';
import {
  Member,
  ModelMemberIn,
  ModelMemberOut,
  ModelMembersOut,
  ResponseMemberDto,
  TModelMemberWithRoleOut,
} from './entities';

export interface IMemberRepo {
  update(
    data: Pick<Partial<ModelMemberIn>, 'roleId'>,
    memberId: Member['id'],
    projectId: Member['projectId'],
  ): ModelMemberOut;
  delete(
    memberId: Member['id'],
    projectId: Member['projectId'],
  ): ModelMemberOut;
  getMember(
    memberId: Member['id'],
    ops: { accBy: Prisma.MemberWhereInput },
  ): ModelMemberOut;
  getMemberByInviteeIdAndProjectId(
    inviteeId: Member['inviteeId'],
    projectId: Member['projectId'],
  ): ModelMemberOut;
  getMembersForProject(
    projectId: Member['projectId'],
    ops: { accBy: Prisma.MemberWhereInput },
  ): ModelMembersOut;
  getMemberByUserIdAndProjectIdWithRole(
    inviteeId: Member['inviteeId'],
    projectId: Member['projectId'],
  ): TModelMemberWithRoleOut;
}

export interface IMemberService {
  update(
    data: UpdateMemberDto,
    memberId: Member['id'],
    projectId: Member['projectId'],
  ): ModelMemberOut;
  delete(
    memberId: Member['id'],
    projectId: Member['projectId'],
  ): ModelMemberOut;
  getMember(
    memberId: Member['id'],
    ops?: { accBy?: Prisma.MemberWhereInput },
  ): ModelMemberOut;
  getMemberByInviteeIdAndProjectId(
    inviteeId: Member['inviteeId'],
    projectId: Member['projectId'],
  ): ModelMemberOut;
  getMembersForProject(
    projectId: Member['projectId'],
    ops?: { accBy?: Prisma.MemberWhereInput },
  ): ModelMembersOut;
  getMemberByUserIdAndProjectIdWithRole(
    inviteeId: Member['inviteeId'],
    projectId: Member['projectId'],
  ): TModelMemberWithRoleOut;
}

export interface IMemberController {
  update(
    data: UpdateMemberDto,
    memberId: Member['id'],
    projectId: Member['projectId'],
  ): ResponseMemberDto;
  delete(
    memberId: Member['id'],
    projectId: Member['projectId'],
  ): ResponseMemberDto;
  getMember(
    memberId: Member['id'],
    accBy: Prisma.MemberWhereInput,
  ): ResponseMemberDto;
  getMembersForProject(
    projectId: Member['projectId'],
    accBy: Prisma.MemberWhereInput,
  ): ResponseMemberDto;
}
