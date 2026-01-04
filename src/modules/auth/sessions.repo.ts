import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { ISessionRepo } from './types/interfaces';
import {
  TCreateSession,
  TSession,
  TSessions,
  TUpdateSession,
} from './types/entities';
import { PrismaService } from '../prisma/prisma.service';
import { I18nService } from 'nestjs-i18n';
import { SESSION } from './constants';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class SessionsRepo implements ISessionRepo {
  constructor(
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService,
  ) {}
  async create(data: TCreateSession): Promise<TSession> {
    try {
      return await this.prisma.$transaction(async (tx) => {
        // check session limitations
        const sessions = await tx.session.findMany({
          where: { userId: data.userId },
          select: { id: true },
          orderBy: { createdAt: 'asc' },
        });
        if (sessions.length >= SESSION.MAX_SESSIONS) {
          await tx.session.delete({ where: { id: sessions[0].id } });
        }
        // create session
        return await tx.session.create({ data });
      });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getAllForUserByUserId(userId: string): Promise<TSessions> {
    try {
      return await this.prisma.session.findMany({ where: { userId } });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }
  async getBySid(sid: string): Promise<TSession> {
    try {
      return await this.prisma.session.findUniqueOrThrow({
        where: { id: sid },
      });
    } catch (error) {
      console.log(error);
      if (
        error instanceof PrismaClientKnownRequestError &&
        'P2025' == error.code
      ) {
        throw new NotFoundException(this.i18n.t('session.error.not_found'));
      }
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async updateBySid(data: TUpdateSession, sid: string): Promise<TSession> {
    try {
      return await this.prisma.session.update({
        where: { id: sid },
        data: { hashedToken: data.hashedToken, rotation: data.rotation },
      });
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async deleteBySid(sid: string): Promise<TSession> {
    try {
      return await this.prisma.session.delete({
        where: { id: sid },
      });
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }
}
