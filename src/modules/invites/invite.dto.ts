import { InviteState, MemberRole } from '@prisma/client';
import { IsIn, IsOptional } from 'class-validator';
import { MEMBER_ROLE } from '../member-roles/constants';
import { INVITE_STATES } from '../invite-states/constants';

export class CreateInviteDto {
  @IsIn([MEMBER_ROLE.ROLE.VALUES.EDITOR, MEMBER_ROLE.ROLE.VALUES.MANAGER])
  role: MemberRole['value'];
}

export class UpdateInviteDto {
  @IsOptional()
  @IsIn([MEMBER_ROLE.ROLE.VALUES.EDITOR, MEMBER_ROLE.ROLE.VALUES.MANAGER])
  role: MemberRole['value'];
}

export class UpdateInviteApprovalDto {
  @IsIn([INVITE_STATES.STATE.VALUES.REJECT, INVITE_STATES.STATE.VALUES.ACCEPT])
  state: InviteState['value'];
}
