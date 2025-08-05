import { ResponseUserDto } from 'src/modules/users/types/entities';

export interface IController {
  signup(): ResponseUserDto;
}
