import { TUser, User } from 'src/modules/users/types/entities';
import { IResponse } from 'src/common';
import { Response, Request } from 'express';
import {
  TCreateSession,
  TSession,
  TSessionDto,
  TSessionReturnedObject,
  TSessions,
  TUpdateSession,
} from './entities';

export interface IAuthController {
  signup(
    data: Pick<User, 'email' | 'name' | 'password'>,
  ): Promise<IResponse<null>>;
  signin(
    data: Pick<User, 'email' | 'password'>,
    res: Response,
  ): Promise<IResponse<TSessionDto>>;
  signout(sessionToken: string, res: Response): Promise<IResponse<null>>;
  refresh(sessionToken: string, res: Response): Promise<IResponse<TSessionDto>>;
}

export interface IAuthService {
  signup(data: Pick<User, 'email' | 'name' | 'password'>): Promise<void>;
  signin(data: Pick<User, 'email' | 'password'>): Promise<TUser>;
}

export interface ISessionService {
  create(userId: string): Promise<TSessionReturnedObject>;
  refreshSession(sessionToken: string): Promise<TSessionReturnedObject>;
  delete(sessionId: string): Promise<void>;
}

export interface ISessionRepo {
  getAllForUserByUserId(userId: string): Promise<TSessions>;
  create(data: TCreateSession): Promise<TSession>;
  updateBySid(data: TUpdateSession, sid: string): Promise<TSession>;
  deleteBySid(sid: string): Promise<TSession>;
}

export interface ISessionUtils {
  genToken(): string;
  hashToken(token: string): string;
  createSessionToken(token: string, sessionId: string): string;
  destructorSessionToken(sessionToken: string): [string, string];
  verify(sessionToken: string, session: TSession): void;
}
