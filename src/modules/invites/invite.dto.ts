import { InviteState, MemberRole } from '@prisma/client';
import { IsIn, IsOptional } from 'class-validator';
import { MEMBER_ROLE } from '../member-roles/constants';
import { INVITE } from './constants';

export class CreateInviteDto {
  @IsIn([MEMBER_ROLE.ROLE.VALUES.R0, MEMBER_ROLE.ROLE.VALUES.R1])
  role: MemberRole['value'];
}

export class UpdateInviteDto {
  @IsOptional()
  @IsIn([MEMBER_ROLE.ROLE.VALUES.R0, MEMBER_ROLE.ROLE.VALUES.R1])
  role: MemberRole['value'];
}

export class UpdateInviteApprovalDto {
  @IsIn([INVITE.STATE.VALUES.V1, INVITE.STATE.VALUES.V2])
  state: InviteState['value'];
}
