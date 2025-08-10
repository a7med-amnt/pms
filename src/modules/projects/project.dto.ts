import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { PROJECT } from './constants';

export class CreateProjectDto {
  @IsString()
  @MinLength(PROJECT.NAME.MIN_LENGTH)
  @MaxLength(PROJECT.NAME.MAX_LENGTH)
  name: string;

  @IsString()
  @IsOptional()
  @MinLength(PROJECT.DESCRIPTION.MIN_LENGTH)
  @MaxLength(PROJECT.DESCRIPTION.MAX_LENGTH)
  description: string;
}

export class UpdateProjectDto {
  @IsString()
  @IsOptional()
  @MinLength(PROJECT.NAME.MIN_LENGTH)
  @MaxLength(PROJECT.NAME.MAX_LENGTH)
  name?: string;

  @IsString()
  @IsOptional()
  @MinLength(PROJECT.DESCRIPTION.MIN_LENGTH)
  @MaxLength(PROJECT.DESCRIPTION.MAX_LENGTH)
  description?: string;
}
