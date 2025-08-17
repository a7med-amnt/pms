import { Injectable } from '@nestjs/common';
import { UserRolesRepo } from './user-roles.repo';
import { IUserRolesService, TModelUserRoleOut, TUserRole } from './types';
import { CreateUserRoleDto, UpdateUserRoleDto } from './user-roles.dto';

@Injectable()
export class UserRolesService implements IUserRolesService {
  constructor(private readonly repo: UserRolesRepo) {}

  async create(data: CreateUserRoleDto): TModelUserRoleOut {
    return await this.repo.create(data);
  }

  async update(
    data: UpdateUserRoleDto,
    id: TUserRole['id'],
  ): TModelUserRoleOut {
    return await this.repo.update(data, id);
  }

  async delete(id: TUserRole['id']): TModelUserRoleOut {
    return await this.repo.delete(id);
  }

  async getByRole(role: TUserRole['value']): TModelUserRoleOut {
    return await this.repo.getByRole(role);
  }

  async getAll(): TModelUserRoleOut<[]> {
    return await this.repo.getAll();
  }
}
