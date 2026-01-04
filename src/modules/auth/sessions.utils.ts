// import crypto from 'crypto';
import { SESSION, SESSION_COOKIE_OPIONS } from './constants';
import * as bcrypt from 'bcryptjs';
import { ISessionUtils } from './types/interfaces';
import { TSession } from './types/entities';
import { I18nService } from 'nestjs-i18n';
import { UnauthorizedException } from '@nestjs/common';
import { Request as Req, Response as Res } from 'express';

export class SessionsUtils implements ISessionUtils {
  constructor(public readonly i18n: I18nService) {}
  verify(sessionToken: string, session: TSession): void {
    // check token
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [_, token] = this.destructorSessionToken(sessionToken);
    if (!this.compareToken(token, session.hashedToken)) {
      throw new UnauthorizedException(this.i18n.t('session.error.token'));
    }
    // check ttl
    if (session.ttl.getMilliseconds() < Date.now()) {
      throw new UnauthorizedException(this.i18n.t('session.error.ttl'));
    }

    // check rotation count
    if (session.rotation.getMilliseconds() < Date.now()) {
      throw new UnauthorizedException(this.i18n.t('session.error.rotation'));
    }
  }

  destructorSessionToken(sessionToken: string): [string, string] {
    return [
      sessionToken.split(SESSION.TOKON_SID_SEPARATOR)[1],
      sessionToken.split(SESSION.TOKON_SID_SEPARATOR)[0],
    ];
  }

  genToken(length = SESSION.HASHED_TOKEN_LENGTH): string {
    return 'skjfosjofjssjoofofowfoi';
  }

  hashToken(token: string): string {
    return bcrypt.hashSync(token, bcrypt.genSaltSync());
  }

  compareToken(token: string, hashedToken: string): boolean {
    return bcrypt.compareSync(token, hashedToken);
  }

  createSessionToken(token: string, sessionId: string): string {
    return `${token}${SESSION.TOKON_SID_SEPARATOR}${sessionId}`;
  }
}

export class SessionHttpUtils {
  constructor(public readonly i18n: I18nService) {}

  getSessionTokenOrThrow(req: Req): string {
    const token = req.cookies[SESSION.SESSION_TOKEN_COOKIE_NAME] as
      | string
      | undefined;

    if (!token)
      throw new UnauthorizedException(
        this.i18n.t('session.error.cookie_not_found'),
      );
    return token;
  }

  setSessionToken(sessionToken: string, res: Res): void {
    res.cookie(
      SESSION.SESSION_TOKEN_COOKIE_NAME,
      sessionToken,
      SESSION_COOKIE_OPIONS,
    );
  }

  deleteSessionToken(res: Res): void {
    res.clearCookie(SESSION.SESSION_TOKEN_COOKIE_NAME);
  }
}
