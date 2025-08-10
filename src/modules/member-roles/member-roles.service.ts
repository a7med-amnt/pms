import { Injectable } from '@nestjs/common';
import { IMemberRolesService } from './types/interfaces';
import { MemberRole, MemberRolesValues } from '@prisma/client';
import { CreateMemberRoleDto, UpdateMemberRoleDto } from './member-roles.dto';
import { ModelMemberRole, ModelMemberRoles } from './types/entities';
import { MemberRolesRepo } from './member-roles.repo';

@Injectable()
export class MemberRolesService implements IMemberRolesService {
  constructor(private readonly repo: MemberRolesRepo) {}

  async create(data: CreateMemberRoleDto): ModelMemberRole {
    return await this.repo.create(data);
  }

  async update(
    data: UpdateMemberRoleDto,
    id: MemberRole['id'],
  ): ModelMemberRole {
    return await this.repo.update(data, id);
  }

  async delete(id: MemberRole['id']): ModelMemberRole {
    return await this.repo.delete(id);
  }

  async getByRole(role: MemberRolesValues): ModelMemberRole {
    return await this.repo.getByRole(role);
  }

  async getAll(): ModelMemberRoles {
    return await this.repo.getAll();
  }
}
