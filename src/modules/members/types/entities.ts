import { MemberRole, Member as TPrismaMember } from '@prisma/client';
import { IResponse } from 'src/common';

export type Member = TPrismaMember;
export type TMemberWithRole = TPrismaMember & { role: MemberRole };

export type ResponseMemberDto = Promise<IResponse<Member | Member[]>>;

export type ModelMemberOut = Promise<Member>;
export type TModelMemberWithRoleOut = Promise<TMemberWithRole>;
export type ModelMembersOut = Promise<Member[]>;
export type ModelMemberIn = Required<
  Pick<Member, 'inviteeId' | 'projectId' | 'inviterId' | 'roleId'>
>;
