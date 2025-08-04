import { type User as PrismaUserType } from '@prisma/client';

// user
export type User = PrismaUserType;

// dtos

export type ResponseUserDto = Promise<Pick<
  User,
  'email' | 'createdAt' | 'id' | 'name' | 'updateAt'
> | null>;

export type UpdatUserDto = Partial<
  Pick<User, 'email' | 'name'> & { newPassword: string; currentPssword: string }
>;
