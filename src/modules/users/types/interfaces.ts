// repositories

import { ResponseUserDto, User } from './entities';

// user repo
export interface IUserRepo {
  create(
    data: Pick<User, 'email' | 'name' | 'password' | 'roleId'>,
  ): Promise<User>;
  update(
    id: User['id'],
    data: Partial<Pick<User, 'email' | 'name' | 'password'>>,
  ): Promise<User>;
  getById(id: User['id']): Promise<User<true>>;
  getByEmail(email: User['email']): Promise<User<true>>;
  deleteById(id: User['id']): Promise<User>;
  getMany(): Promise<Omit<User, 'password'>[]>;
}

// user service
export interface IUserService {
  create(data: Pick<User, 'email' | 'name' | 'password'>): Promise<User>;
  update(
    id: User['id'],
    data: Partial<
      Pick<User, 'email' | 'name'> & {
        newPassword: string;
        currentPassword: string;
      }
    >,
  ): Promise<User>;
  getById(id: User['id']): Promise<User<true>>;
  getByEmail(email: User['email']): Promise<User<true>>;
  deleteById(id: User['id'], passowrd: User['password']): Promise<User>;
  getMany(): Promise<Omit<User, 'password'>[]>;
}

// user controller
export interface IUserController {
  update(
    id: User['id'],
    data: Partial<
      Pick<User, 'email' | 'name'> & {
        newPassword: string;
        currentPassword: string;
      }
    >,
  ): ResponseUserDto;
  getById(id: User['id']): ResponseUserDto;
  deleteById(id: User['id'], passowrd: Pick<User, 'password'>): ResponseUserDto;
  getMany(): Promise<Omit<User, 'password'>[]>;
}
