import { Member as TPrismaMember } from '@prisma/client';
import { IResponse } from 'src/types/interfaces';

export type Member = TPrismaMember;

export type ResponseMemberDto = Promise<IResponse<Member | Member[]>>;

export type ModelMemberOut = Promise<Member>;
export type ModelMembersOut = Promise<Member[]>;
export type ModelMemberIn = Required<
  Pick<Member, 'inviteeId' | 'projectId' | 'inviterId' | 'roleId'>
>;
