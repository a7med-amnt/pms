import { Injectable, InternalServerErrorException } from '@nestjs/common';
import {
  AsyncSession,
  TSessionRepo,
  SessionRepoCreateHandlerInput,
  SessionRepoGetByTokenInput,
  SessionRepoRemoveInput,
} from './sessions.type';
import { PrismaClient } from '@prisma/client';
import { I18nService } from 'nestjs-i18n';
import { SESSION } from './constants';

@Injectable()
export class SessionRepo implements TSessionRepo {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly i18n: I18nService,
  ) {}

  async createHandler(data: SessionRepoCreateHandlerInput): AsyncSession {
    try {
      const sessions = await this.prisma.session.findMany({
        select: {
          id: true,
        },
        where: {
          userId: data,
        },
        orderBy: {
          createdAt: 'asc',
        },
      });
      // check the number of sessions for this user
      if (sessions.length == SESSION.MAXIMUMSESSIONS) {
        await this.prisma.session.update({
          data: { status: false },
          where: { id: sessions[0].id },
        });
      }

      // create session
      const newSession = await this.prisma.session.create({
        data: {
          userId: data,
          expiredAt: new Date(Date.now() + SESSION.EXPIRATION_TIME),
          status: true,

          token: 'jlksjfljlsdjfjjfkkj',
        },
      });
      return newSession;
    } catch (err) {
      console.error(err);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getByToken(data: SessionRepoGetByTokenInput): AsyncSession {
    try {
      const session = await this.prisma.session.findUniqueOrThrow({
        where: { token: data },
      });
      return session;
    } catch (err) {
      console.error(err);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async removeByToken(data: SessionRepoRemoveInput): Promise<void> {
    try {
      await this.prisma.session.delete({ where: { token: data } });
    } catch (err) {
      console.error(err);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async disableByToken(token: string, reason?: string): Promise<void> {
    try {
      await this.prisma.session.update({
        data: {
          status: false,
          invalidationDate: new Date(),
          invalidationReason: reason,
        },
        where: { token },
      });
    } catch (err) {
      console.error(err);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }
}
