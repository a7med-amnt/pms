import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ISessionRepo } from './types/interfaces';
import { TCreateSession, TSession, TSessions } from './types/entities';
import { PrismaService } from '../prisma/prisma.service';
import { I18nService } from 'nestjs-i18n';
import { SESSION } from './constants';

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
        if (sessions.length == SESSION.MAX_SESSIONS) {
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
}
