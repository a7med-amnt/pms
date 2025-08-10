import { CreateMemberDto, UpdateMemberDto } from '../members.dto';
import {
  Member,
  ModelMemberIn,
  ModelMemberOut,
  ModelMembersOut,
  ResponseMemberDto,
} from './entities';

export interface IMemberRepo {
  create(data: ModelMemberIn): ModelMemberOut;
  update(
    data: Pick<Partial<ModelMemberIn>, 'roleId'>,
    memberId: Member['id'],
  ): ModelMemberOut;
  delete(memberId: Member['id']): ModelMemberOut;
  getMember(memberId: Member['id']): ModelMemberOut;
  getMemberByInviteeIdAndProjectId(
    inviteeId: Member['inviteeId'],
    projectId: Member['projectId'],
  ): ModelMemberOut;
  getMembersForProject(projectId: Member['projectId']): ModelMembersOut;
}

export interface IMemberService {
  create(data: CreateMemberDto & { userId: string }): ModelMemberOut;
  update(data: UpdateMemberDto, memberId: Member['id']): ModelMemberOut;
  delete(memberId: Member['id']): ModelMemberOut;
  getMember(memberId: Member['id']): ModelMemberOut;
  getMemberByInviteeIdAndProjectId(
    inviteeId: Member['inviteeId'],
    projectId: Member['projectId'],
  ): ModelMemberOut;
  getMembersForProject(projectId: Member['projectId']): ModelMembersOut;
}

export interface IMemberController {
  create(data: CreateMemberDto, uderId: string): ResponseMemberDto;
  update(data: UpdateMemberDto, memberId: Member['id']): ResponseMemberDto;
  delete(memberId: Member['id']): ResponseMemberDto;
  getMember(memberId: Member['id']): ResponseMemberDto;
  getMembersForProject(projectId: Member['projectId']): ResponseMemberDto;
}
