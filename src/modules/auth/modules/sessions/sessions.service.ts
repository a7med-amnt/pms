import { Injectable, UnauthorizedException } from '@nestjs/common';
import {
  AsyncSession,
  SessionCreateInput,
  SessionCreateOutput,
  SessionVerifyOutput,
  TSessionService,
} from './sessions.type';
import { SessionRepo } from './sessions.repo';
import { I18nService } from 'nestjs-i18n';
@Injectable()
export class SessionService implements TSessionService {
  constructor(
    private readonly repo: SessionRepo,
    private readonly i18n: I18nService,
  ) {}
  async create(data: SessionCreateInput): SessionCreateOutput {
    return await this.repo.createHandler(data.userId);
  }
  async verify(token: string): SessionVerifyOutput {
    // get session
    const session = await this.getByToken(token);

    // verify session
    // rule 1 check status
    if (!session.status) {
      // disable session
      await this.disableByToken(token);
      throw new UnauthorizedException(this.i18n.t('user.auth.unauthorize'));
    }

    // rule 2 check ttl
    if (Number(session.expiredAt) <= Date.now()) {
      await this.disableByToken(token, 'TTL');
      throw new UnauthorizedException(this.i18n.t('user.auth.unauthorized'));
    }
  }
  async disableByToken(token: string, message?: string): Promise<void> {
    await this.repo.disableByToken(token, message);
  }
  async getByToken(token: string): AsyncSession {
    return await this.repo.getByToken(token);
  }
}
