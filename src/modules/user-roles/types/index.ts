import { UserRole as PrismaUserRole } from '@prisma/client';
import { CreateUserRoleDto, UpdateUserRoleDto } from '../user-roles.dto';
import { IResponse } from 'src/common';

export type TUserRole = PrismaUserRole;

export type TModelUserRoleOut<R = undefined> = R extends undefined
  ? Promise<TUserRole>
  : Promise<TUserRole[]>;

export type TDtoUserRoleOut<R = undefined> = R extends undefined
  ? Promise<IResponse<TUserRole>>
  : Promise<IResponse<TUserRole[]>>;

export interface IUserRolesRepo {
  create(data: CreateUserRoleDto): TModelUserRoleOut;
  update(data: UpdateUserRoleDto, id: TUserRole['id']): TModelUserRoleOut;
  delete(id: TUserRole['id']): TModelUserRoleOut;
  getByRole(role: TUserRole['value']): TModelUserRoleOut;
  getAll(): TModelUserRoleOut<[]>;
}

export interface IUserRolesService {
  create(data: CreateUserRoleDto): TModelUserRoleOut;
  update(data: UpdateUserRoleDto, id: TUserRole['id']): TModelUserRoleOut;
  delete(id: TUserRole['id']): TModelUserRoleOut;
  getByRole(role: TUserRole['value']): TModelUserRoleOut;
  getAll(): TModelUserRoleOut<[]>;
}

export interface IUserRolesController {
  create(data: CreateUserRoleDto): TDtoUserRoleOut;
  update(data: UpdateUserRoleDto, id: TUserRole['id']): TDtoUserRoleOut;
  delete(id: TUserRole['id']): TDtoUserRoleOut;
  getByRole(role: TUserRole['value']): TDtoUserRoleOut;
  getAll(): TDtoUserRoleOut<[]>;
}
