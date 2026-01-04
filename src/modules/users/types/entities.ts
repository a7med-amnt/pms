import { UserRole, type User as PrismaUserType } from '@prisma/client';
import { TUserRole } from 'src/modules/user-roles/types';

export type User<IncludeRole extends boolean = false> = IncludeRole extends true
  ? PrismaUserType & {
      role: UserRole;
    }
  : PrismaUserType;
export type TUser = { role: TUserRole } & User;
export type TUserDto = Pick<
  TUser,
  'email' | 'name' | 'createdAt' | 'id' | 'updateAt' | 'role'
>;

export type ResponseUserDto = Promise<Pick<
  User<true>,
  'email' | 'createdAt' | 'id' | 'name' | 'updateAt'
> | null>;

export type UpdatUserDto = Partial<
  Pick<User, 'email' | 'name'> & { newPassword: string; currentPssword: string }
>;
