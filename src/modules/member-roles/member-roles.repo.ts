import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { IMemberRolesRepo } from './types/interfaces';
import { MemberRole, MemberRolesValues } from '@prisma/client';
import { CreateMemberRoleDto, UpdateMemberRoleDto } from './member-roles.dto';
import { ModelMemberRole, ModelMemberRoles } from './types/entities';
import { I18nService } from 'nestjs-i18n';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class MemberRolesRepo implements IMemberRolesRepo {
  constructor(
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService,
  ) {}

  async create(data: CreateMemberRoleDto): ModelMemberRole {
    try {
      return await this.prisma.memberRole.create({ data });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async update(
    data: UpdateMemberRoleDto,
    id: MemberRole['id'],
  ): ModelMemberRole {
    try {
      return await this.prisma.memberRole.update({ where: { id }, data });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async delete(id: MemberRole['id']): ModelMemberRole {
    try {
      return await this.prisma.memberRole.delete({ where: { id } });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getByRole(role: MemberRolesValues): ModelMemberRole {
    try {
      return await this.prisma.memberRole.findUniqueOrThrow({
        where: { value: role },
      });
    } catch (error) {
      console.log(error);
      if (
        error instanceof PrismaClientKnownRequestError &&
        'P2025' == error.code
      ) {
        throw new NotFoundException(
          this.i18n.t('member.member_role.error.not_found'),
        );
      }
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getAll(): ModelMemberRoles {
    try {
      return await this.prisma.memberRole.findMany();
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }
}
