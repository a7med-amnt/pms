import { User } from 'src/modules/users/types/entities';
import { IResponse } from 'src/common';
import { Request } from 'express';
import { TCreateSession, TSession, TSessions } from './entities';

export interface IAuthController {
  signup(
    data: Pick<User, 'email' | 'name' | 'password'>,
  ): Promise<IResponse<null>>;
  signin(
    data: Pick<User, 'email' | 'password'>,
  ): Promise<IResponse<{ access_token: string }>>;
  signout(req: Request): Promise<IResponse<void>>;
  refresh(req: Request): Promise<IResponse<{ access_token: string }>>;
}

export interface IAuthService {
  signup(data: Pick<User, 'email' | 'name' | 'password'>): Promise<void>;
  signin(data: Pick<User, 'email' | 'password'>): Promise<string>;
}

export interface ISessionService {
  create(userId: string): Promise<TSession>;
  get(sessionId: string): Promise<TSession>;
  getAllForUserByUserId(userId): Promise<TSessions>;
  verify(hashedToken, token: string): boolean;
  delete(sessionId: string): Promise<void>;
  deleteAllForUser(userId: string): Promise<void>;
  genToken(): string;
  hashToken(token: string): string;
  createSessionToken(hashedToken: string, sessionId: string): string;
  destructorSessionToken(sessionToken: string): [string, string];
}

export interface ISessionRepo {
  getAllForUserByUserId(userId: string): Promise<TSessions>;
  create(data: TCreateSession): Promise<TSession>;
}
