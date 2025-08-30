import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { I18nService } from 'nestjs-i18n';
import { IProjectsRepo } from './types/interfaces';
import { Prisma, Project } from '@prisma/client';
import {
  ProjectModelIn,
  ProjectModelOut,
  ProjectsModelOut,
} from './types/entities';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { MemberRolesService } from '../member-roles/member-roles.service';
import { MEMBER_ROLE } from '../member-roles/constants';

@Injectable()
export class ProjectsRepo implements IProjectsRepo {
  constructor(
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService,
    private readonly memberRoles: MemberRolesService,
  ) {}

  async create(
    data: ProjectModelIn,
    creatorId: Project['creatorId'],
  ): ProjectModelOut {
    try {
      const role = await this.memberRoles.getByRole(MEMBER_ROLE.ROLE.VALUES.R0);

      return await this.prisma.project.create({
        data: {
          ...data,
          creator: { connect: { id: creatorId } },
          members: {
            create: {
              role: { connect: { id: role.id } },
              invitee: { connect: { id: creatorId } },
            },
          },
        },
      });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async update(
    data: Partial<ProjectModelIn>,
    id: Project['id'],
  ): ProjectModelOut {
    try {
      return await this.prisma.project.update({ where: { id }, data });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async delete(id: Project['id']): ProjectModelOut {
    try {
      return await this.prisma.project.delete({ where: { id } });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getById(
    id: Project['id'],
    ops: { accBy: Prisma.ProjectWhereInput } = { accBy: {} },
  ): ProjectModelOut {
    try {
      return await this.prisma.project.findUniqueOrThrow({
        where: { id, AND: [ops.accBy] },
      });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        'P2025' === error.code
      ) {
        throw new NotFoundException(this.i18n.t('project.error.not_found'));
      }

      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getAllForUser(
    userId: string,
    ops: Prisma.ProjectWhereInput = {},
  ): ProjectsModelOut {
    try {
      return await this.prisma.project.findMany({
        where: {
          AND: [{ members: { some: { inviteeId: userId } } }, ops],
        },
      });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }
}
