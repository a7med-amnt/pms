import { IsIn, IsOptional } from 'class-validator';
import { MEMBER } from './constants';
import { MemberRolesValues } from '@prisma/client';

export class UpdateMemberDto {
  @IsIn([MEMBER.ROLES.R0, MEMBER.ROLES.R1])
  @IsOptional()
  role?: MemberRolesValues;
}
