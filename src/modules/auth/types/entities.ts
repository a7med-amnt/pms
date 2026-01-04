import { Session } from '@prisma/client';

export type TSession = Session;
export type TSessions = Session[];
export type TCreateSession = {
  userId: string;
  ttl: Date;
  rotation: Date;
  hashedToken: string;
};
export type TUpdateSession = {
  rotation: Date;
  hashedToken: string;
};
export type TSessionReturnedObject = {
  sessionToken: string;
  accessToken: string;
};

export type TSessionDto = { accessToken: string };
