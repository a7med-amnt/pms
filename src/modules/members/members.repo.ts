import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { IMemberRepo } from './types/interfaces';
import {
  Member,
  ModelMemberIn,
  ModelMemberOut,
  ModelMembersOut,
  TModelMemberWithRoleOut,
} from './types/entities';
import { PrismaService } from '../prisma/prisma.service';
import { I18nService } from 'nestjs-i18n';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { Prisma } from '@prisma/client';

@Injectable()
export class MemberRepo implements IMemberRepo {
  constructor(
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService,
  ) {}

  async update(
    data: Pick<Partial<ModelMemberIn>, 'roleId'>,
    memberId: Member['id'],
    projectId: Member['projectId'],
  ): ModelMemberOut {
    try {
      return await this.prisma.member.update({
        where: { id: memberId, projectId },
        data,
      });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async delete(
    memberId: Member['id'],
    projectId: Member['projectId'],
  ): ModelMemberOut {
    try {
      return await this.prisma.member.delete({
        where: { id: memberId, projectId },
      });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getMember(
    memberId: Member['id'],
    ops: { accBy: Prisma.MemberWhereInput } = { accBy: {} },
  ): ModelMemberOut {
    try {
      return await this.prisma.member.findUniqueOrThrow({
        where: { id: memberId, AND: [ops.accBy] },
      });
    } catch (error) {
      console.log(error);
      if (
        error instanceof PrismaClientKnownRequestError &&
        'P2025' == error.code
      ) {
        throw new NotFoundException(this.i18n.t('member.error.not_found'));
      }
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getMembersForProject(
    projectId: Member['projectId'],
    ops: { accBy: Prisma.MemberWhereInput } = { accBy: {} },
  ): ModelMembersOut {
    try {
      return await this.prisma.member.findMany({
        where: { projectId, AND: [ops.accBy] },
      });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getMemberByInviteeIdAndProjectId(
    inviteeId: Member['inviteeId'],
    projectId: Member['projectId'],
  ): ModelMemberOut {
    try {
      return await this.prisma.member.findUniqueOrThrow({
        where: { inviteeId_projectId: { inviteeId, projectId } },
        include: { role: true },
      });
    } catch (error) {
      console.log(error);
      if (
        error instanceof PrismaClientKnownRequestError &&
        'P2025' == error.code
      ) {
        throw new NotFoundException(this.i18n.t('member.error.not_found'));
      }
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getMemberByUserIdAndProjectIdWithRole(
    inviteeId: Member['inviteeId'],
    projectId: Member['projectId'],
  ): TModelMemberWithRoleOut {
    try {
      return await this.prisma.member.findUniqueOrThrow({
        where: { inviteeId_projectId: { inviteeId, projectId } },
        include: { role: true },
      });
    } catch (error) {
      console.log(error);
      if (
        error instanceof PrismaClientKnownRequestError &&
        'P2025' == error.code
      ) {
        throw new NotFoundException(this.i18n.t('member.error.not_found'));
      }
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }
}
