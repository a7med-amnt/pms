import { Injectable } from '@nestjs/common';
import crypto from 'crypto';
import { SESSION } from './constants';
import * as bcrypt from 'bcryptjs';
import { SessionsRepo } from './sessions.repo';

@Injectable()
export class SessionsService {
  constructor(private readonly repo: SessionsRepo) {}
  async create(userId: string) {
    // gen token
    const token = this.genToken();

    // create hash token
    const hashedToken = this.hashToken(token);
    // create ttl
    const ttl = new Date(Date.now() + 7 * 24 * 60 * 1000);

    // create rotation
    const rotation = new Date(Date.now() + 3 * 24 * 60 * 1000);

    // call repo to create session with the data
    return await this.repo.create({ hashedToken, ttl, rotation, userId });
  }
  genToken(length = SESSION.HASHED_TOKEN_LENGTH): string {
    return crypto.randomBytes(length).toString('hex');
  }
  hashToken(token: string): string {
    return bcrypt.hashSync(token, bcrypt.genSaltSync());
  }
  createSessionToken(hashedToken: string, sessionId: string): string {
    return `${hashedToken}%${sessionId}`;
  }
}
