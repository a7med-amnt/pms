import {
  IsEmail,
  IsOptional,
  IsString,
  Length,
  Validate,
} from 'class-validator';
import { PairPassword } from './custom-class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @Length(2, 20)
  name: string;

  @IsOptional()
  @IsString()
  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  @Length(5, 15)
  @Validate(PairPassword, { message: 'current password most be provided' })
  newPassword: string;

  @IsOptional()
  @IsString()
  @Length(5, 15)
  @Validate(PairPassword, { message: 'new password most be provided' })
  currentPassword: string;
}

export class CreateUserDto {
  @IsString()
  @Length(2, 20)
  name: string;

  @IsString()
  @IsEmail()
  email: string;

  @IsString()
  @Length(5, 15)
  password: string;
}

export class DeleteUserDto {
  @IsString()
  @Length(5, 15)
  password: string;
}
