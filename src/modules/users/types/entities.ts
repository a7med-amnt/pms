import { UserRole, type User as PrismaUserType } from '@prisma/client';

// user
export type User<IncludeRole extends boolean = false> = IncludeRole extends true
  ? PrismaUserType & {
      role: UserRole;
    }
  : PrismaUserType;
// dtos

export type ResponseUserDto = Promise<Pick<
  User<true>,
  'email' | 'createdAt' | 'id' | 'name' | 'updateAt'
> | null>;

export type UpdatUserDto = Partial<
  Pick<User, 'email' | 'name'> & { newPassword: string; currentPssword: string }
>;
