import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { IUserRolesRepo, TModelUserRoleOut, TUserRole } from './types';
import { CreateUserRoleDto, UpdateUserRoleDto } from './user-roles.dto';
import { I18nService } from 'nestjs-i18n';
import { PrismaService } from '../prisma/prisma.service';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class UserRolesRepo implements IUserRolesRepo {
  constructor(
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService,
  ) {}

  async create(data: CreateUserRoleDto): TModelUserRoleOut {
    try {
      return await this.prisma.userRole.create({ data });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }
  async update(
    data: UpdateUserRoleDto,
    id: TUserRole['id'],
  ): TModelUserRoleOut {
    try {
      return await this.prisma.userRole.update({ where: { id }, data });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async delete(id: TUserRole['id']): TModelUserRoleOut {
    try {
      return await this.prisma.userRole.delete({ where: { id } });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getByRole(role: TUserRole['value']): TModelUserRoleOut {
    try {
      return await this.prisma.userRole.findUniqueOrThrow({
        where: { value: role },
      });
    } catch (error) {
      console.log(error);
      if (
        error instanceof PrismaClientKnownRequestError &&
        'P2025' == error.code
      ) {
        throw new NotFoundException(this.i18n.t('user_role.error.not_found'));
      }
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getAll(): TModelUserRoleOut<[]> {
    try {
      return await this.prisma.userRole.findMany();
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }
}
