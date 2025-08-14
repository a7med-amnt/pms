import { MemberRole, MemberRolesValues } from '@prisma/client';
import { IResponse } from 'src/common';

export { type MemberRole, type MemberRolesValues };

export type ResponseMemberRolesDto = Promise<
  IResponse<MemberRole | MemberRole[]>
>;

export type ModelMemberRole = Promise<MemberRole>;
export type ModelMemberRoles = Promise<MemberRole[]>;
