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
import { UserRolesService } from './user-roles.service';
import { I18nService } from 'nestjs-i18n';
import { IUserRolesController, TDtoUserRoleOut, TUserRole } from './types';
import { CreateUserRoleDto, UpdateUserRoleDto } from './user-roles.dto';

@Controller('user-roles')
export class UserRolesController implements IUserRolesController {
  constructor(
    private readonly service: UserRolesService,
    private readonly i18n: I18nService,
  ) {}
  @Post()
  async create(@Body() data: CreateUserRoleDto): TDtoUserRoleOut {
    const userRole = await this.service.create(data);

    return {
      messsage: this.i18n.t('user_role.success.create'),
      data: userRole,
    };
  }

  @Patch(':id')
  async update(
    @Body() data: UpdateUserRoleDto,
    @Param('id', ParseUUIDPipe) id: TUserRole['id'],
  ): TDtoUserRoleOut {
    const role = await this.service.update(data, id);

    return {
      messsage: this.i18n.t('user_role.success.update'),
      data: role,
    };
  }

  @Delete(':id')
  async delete(
    @Param(':id', ParseUUIDPipe) id: TUserRole['id'],
  ): TDtoUserRoleOut {
    const role = await this.service.delete(id);

    return {
      messsage: this.i18n.t('user_role.success.delete'),
      data: role,
    };
  }

  @Get(':role')
  async getByRole(@Param('role') role: TUserRole['value']): TDtoUserRoleOut {
    const userRole = await this.service.getByRole(role);

    return {
      messsage: this.i18n.t('user_role.success.find'),
      data: userRole,
    };
  }

  @Get()
  async getAll(): TDtoUserRoleOut<[]> {
    const roles = await this.service.getAll();
    return {
      messsage: this.i18n.t('user_role.success.find'),
      data: roles,
    };
  }
}
