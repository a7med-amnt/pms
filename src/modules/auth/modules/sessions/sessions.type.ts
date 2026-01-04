import { Session as PrismaSession } from '@prisma/client';
import { promises } from 'dns';

export type Session = PrismaSession;
export type AsyncSession = Promise<Session>;
export type SessionCreateInput = {
  userId: string;
};

export type SessionVerifyOutput = Promise<void>;

export type SessionCreateOutput = AsyncSession;

// interfaces
export type TSessionService = {
  create(data: SessionCreateInput): SessionCreateOutput;
  verify(token: string): SessionVerifyOutput;
  disableByToken(token: string, message?: string): Promise<void>;
  getByToken(token: string): AsyncSession;
};

export type SessionRepoRemoveInput = string;
export type SessionRepoGetByTokenInput = string;
export type SessionRepoCreateHandlerInput = string;

export type TSessionRepo = {
  createHandler(data: SessionRepoCreateHandlerInput): AsyncSession;
  removeByToken(data: SessionRepoRemoveInput): Promise<void>;
  getByToken(data: SessionRepoGetByTokenInput): AsyncSession;
  disableByToken(token: string, reason?: string): Promise<void>;
};
