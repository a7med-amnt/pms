import {
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { USER_ROLE } from './constants';
import { TUserRole } from './types';

export class CreateUserRoleDto {
  @IsString()
  @MinLength(USER_ROLE.NAME.MIN_LENGTH)
  @MaxLength(USER_ROLE.NAME.MAX_lENGTH)
  name: string;

  @IsIn([USER_ROLE.ROLE.VALUES.R0, USER_ROLE.ROLE.VALUES.R1])
  value: TUserRole['value'];
}

export class UpdateUserRoleDto {
  @IsOptional()
  @IsString()
  @MinLength(USER_ROLE.NAME.MIN_LENGTH)
  @MaxLength(USER_ROLE.NAME.MAX_lENGTH)
  name?: string;

  @IsOptional()
  @IsIn([USER_ROLE.ROLE.VALUES.R0, USER_ROLE.ROLE.VALUES.R1])
  value?: TUserRole['value'];
}
