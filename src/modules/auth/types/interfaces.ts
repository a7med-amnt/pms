import { User } from 'src/modules/users/types/entities';
import { IResponse } from 'src/types/interfaces';

export interface IAuthController {
  signup(
    data: Pick<User, 'email' | 'name' | 'password'>,
  ): Promise<IResponse<null>>;
  signin(
    data: Pick<User, 'email' | 'password'>,
  ): Promise<IResponse<{ access_token: string }>>;
}

export interface IAuthService {
  signup(data: Pick<User, 'email' | 'name' | 'password'>): Promise<void>;
  signin(data: Pick<User, 'email' | 'password'>): Promise<string>;
}
