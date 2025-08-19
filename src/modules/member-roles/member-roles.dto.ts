import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { MEMBER_ROLE } from './constants';
import { MemberRolesValues } from './types/entities';

export class CreateMemberRoleDto {
  @IsString()
  @MinLength(MEMBER_ROLE.NAME.MIN_LENGTH)
  @MaxLength(MEMBER_ROLE.NAME.MAX_lENGTH)
  name: string;

  @IsString()
  @MinLength(MEMBER_ROLE.ROLE.MIN_LENGTH)
  @MaxLength(MEMBER_ROLE.ROLE.MAX_lENGTH)
  value?: MemberRolesValues;
}

export class UpdateMemberRoleDto {
  @IsString()
  @IsOptional()
  @MinLength(MEMBER_ROLE.NAME.MIN_LENGTH)
  @MaxLength(MEMBER_ROLE.NAME.MAX_lENGTH)
  name?: string;

  @IsString()
  @IsOptional()
  @MinLength(MEMBER_ROLE.ROLE.MIN_LENGTH)
  @MaxLength(MEMBER_ROLE.ROLE.MAX_lENGTH)
  value?: MemberRolesValues;
}
