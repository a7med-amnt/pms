import { IsIn, IsOptional } from 'class-validator';
import { MEMBER } from './constants';
import { MemberRolesValues } from '@prisma/client';

export class UpdateMemberDto {
  @IsIn([MEMBER.ROLES.MANAGER, MEMBER.ROLES.EDITOR])
  @IsOptional()
  role?: MemberRolesValues;
}
