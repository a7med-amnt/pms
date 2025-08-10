import { CreateMemberRoleDto, UpdateMemberRoleDto } from '../member-roles.dto';
import {
  MemberRole,
  MemberRolesValues,
  ModelMemberRole,
  ModelMemberRoles,
  ResponseMemberRolesDto,
} from './entities';

export interface IMemberRolesController {
  create(data: CreateMemberRoleDto): ResponseMemberRolesDto;
  update(
    data: UpdateMemberRoleDto,
    id: MemberRole['id'],
  ): ResponseMemberRolesDto;
  delete(id: MemberRole['id']): ResponseMemberRolesDto;
  getByRole(role: MemberRolesValues): ResponseMemberRolesDto;
  getAll(): ResponseMemberRolesDto;
}

export interface IMemberRolesService {
  create(data: CreateMemberRoleDto): ModelMemberRole;
  update(data: UpdateMemberRoleDto, id: MemberRole['id']): ModelMemberRole;
  delete(id: MemberRole['id']): ModelMemberRole;
  getByRole(role: MemberRolesValues): ModelMemberRole;
  getAll(): ModelMemberRoles;
}

export interface IMemberRolesRepo {
  create(data: CreateMemberRoleDto): ModelMemberRole;
  update(data: UpdateMemberRoleDto, id: MemberRole['id']): ModelMemberRole;
  delete(id: MemberRole['id']): ModelMemberRole;
  getByRole(role: MemberRolesValues): ModelMemberRole;
  getAll(): ModelMemberRoles;
}
