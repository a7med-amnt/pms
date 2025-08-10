import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { IMemberRolesController } from './types/interfaces';
import { MemberRole, MemberRolesValues } from '@prisma/client';
import { CreateMemberRoleDto, UpdateMemberRoleDto } from './member-roles.dto';
import { ResponseMemberRolesDto } from './types/entities';
import { MemberRolesService } from './member-roles.service';
import { I18nService } from 'nestjs-i18n';

@Controller('member-roles')
export class MemberRoleController implements IMemberRolesController {
  constructor(
    private readonly service: MemberRolesService,
    private readonly i18n: I18nService,
  ) {}

  @Post()
  async create(@Body() data: CreateMemberRoleDto): ResponseMemberRolesDto {
    const memberRole = await this.service.create(data);

    return {
      messsage: this.i18n.t('member_role.success.create'),
      data: memberRole,
    };
  }

  @Patch(':id')
  async update(
    @Body() data: UpdateMemberRoleDto,
    @Param('id', ParseUUIDPipe) id: MemberRole['id'],
  ): ResponseMemberRolesDto {
    const memberRole = await this.service.update(data, id);

    return {
      messsage: this.i18n.t('member_role.success.update'),
      data: memberRole,
    };
  }

  @Delete(':id')
  async delete(
    @Param('id', ParseUUIDPipe) id: MemberRole['id'],
  ): ResponseMemberRolesDto {
    const memberRole = await this.service.delete(id);

    return {
      messsage: this.i18n.t('member_role.success.delete'),
      data: memberRole,
    };
  }

  @Get(':role')
  async getByRole(
    @Param('role') role: MemberRolesValues,
  ): ResponseMemberRolesDto {
    const memberRole = await this.service.getByRole(role);

    return {
      messsage: this.i18n.t('member_role.success.find'),
      data: memberRole,
    };
  }

  @Get()
  async getAll(): ResponseMemberRolesDto {
    const memberRoles = await this.service.getAll();
    return {
      messsage: this.i18n.t('member_role.success.find'),
      data: memberRoles,
    };
  }
}
