import { IsIn, IsOptional, IsUUID } from 'class-validator';
import { MEMBER } from './constants';
import { MemberRolesValues } from '@prisma/client';

export class CreateMemberDto {
  @IsIn([MEMBER.ROLES.MANAGER, MEMBER.ROLES.EDITOR])
  @IsOptional()
  role?: MemberRolesValues;

  @IsUUID()
  projectId: string;

  @IsUUID()
  inviteeId: string;
}

export class UpdateMemberDto {
  @IsIn([MEMBER.ROLES.MANAGER, MEMBER.ROLES.EDITOR])
  @IsOptional()
  role?: MemberRolesValues;

  @IsUUID()
  projectId: string;
}
