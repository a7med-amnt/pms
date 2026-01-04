import { Injectable } from '@nestjs/common';

import { SessionsRepo } from './sessions.repo';
import { TSessionReturnedObject } from './types/entities';
import { SessionsUtils } from './sessions.utils';
import { ISessionService } from './types/interfaces';
import { I18nService } from 'nestjs-i18n';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class SessionsService extends SessionsUtils implements ISessionService {
  constructor(
    private readonly repo: SessionsRepo,
    public readonly i18n: I18nService,
    private readonly usersService: UsersService,
    private readonly jwt: JwtService,
  ) {
    super(i18n);
  }

  async create(userId: string): Promise<TSessionReturnedObject> {
    // gen token
    const token = this.genToken();

    // create hash token
    const hashedToken = this.hashToken(token);
    // create ttl
    const ttl = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    // create rotation
    const rotation = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

    // get user to create token for
    const user = await this.usersService.getById(userId);
    const accessToken = this.jwt.sign({ sub: user.id, role: user.role });

    // call repo to create session with the data
    const session = await this.repo.create({
      hashedToken,
      ttl,
      rotation,
      userId,
    });
    return {
      sessionToken: this.createSessionToken(token, session.id),
      accessToken,
    };
  }

  async refreshSession(sessionToken: string): Promise<TSessionReturnedObject> {
    // get sid
    const [sid] = this.destructorSessionToken(sessionToken);

    // get session & verify it
    const session = await this.repo.getBySid(sid);
    this.verify(sessionToken, session);

    // get user to create token for
    const user = await this.usersService.getById(session.userId);
    const accessToken = this.jwt.sign({ sub: user.id, role: user.role });

    // gen token
    const token = this.genToken();

    // create hash token
    const hashedToken = this.hashToken(token);

    // create rotation
    const rotation = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

    await this.repo.updateBySid({ hashedToken, rotation }, sid);

    return {
      sessionToken: this.createSessionToken(token, session.id),
      accessToken,
    };
  }

  async delete(sessionToken: string): Promise<void> {
    const [sid] = this.destructorSessionToken(sessionToken);
    const session = await this.repo.getBySid(sid);
    this.verify(sessionToken, session);
    await this.repo.deleteBySid(sid);
  }
}
