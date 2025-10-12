import { Session } from '@prisma/client';

export type TSession = Session;
export type TSessions = Session[];
export type TCreateSession = {
  userId: string;
  ttl: Date;
  rotation: Date;
  hashedToken: string;
};
