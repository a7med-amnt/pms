import { MemberRole, Member as TPrismaMember } from '@prisma/client';
import { IResponse } from 'src/common';

export type Member<Role extends boolean = false> = Role extends true
  ? TPrismaMember & { role: MemberRole }
  : TPrismaMember;

export type ResponseMemberDto = Promise<IResponse<Member | Member[]>>;

export type ModelMemberOut<Role extends boolean = false> = Promise<
  Member<Role>
>;
export type ModelMembersOut = Promise<Member[]>;
export type ModelMemberIn = Required<
  Pick<Member, 'inviteeId' | 'projectId' | 'inviterId' | 'roleId'>
>;
