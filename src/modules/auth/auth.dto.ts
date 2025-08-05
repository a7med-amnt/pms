import { IsEmail, IsString, Length } from 'class-validator';

export class SignupDto {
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

export class SigninDto {
  @IsString()
  @IsEmail()
  email: string;

  @IsString()
  @Length(5, 15)
  password: string;
}
