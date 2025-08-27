import { ExtractSubjectType } from '@casl/ability';
import { ExecutionContext } from '@nestjs/common';
import { MemberRole, UserRole } from '@prisma/client';
import { TActions, TAppSubjects } from 'src/common/types/auth';

export * from './auth';

export type TMetadata = {
  param: Record<string, string>;
  body: Record<string, string>;
  user: TAuthzUser;
};

export interface IResponse<T> {
  messsage: string;
  data: T;
}

export type TPoliciesMetadata = {
  info: {
    action: TActions;
    subject: ExtractSubjectType<TAppSubjects>;
    field?: string;
  };
  options: {
    skepTarget?: boolean;
    accBy?: boolean;
  };
};

export interface IPolicyService {
  can(ctx: ExecutionContext): Promise<boolean>;
}

export type TAuthzUser = {
  id: string;
  role: UserRole['value'];
};

export type TAuthzUserWithMembership = TAuthzUser & {
  member: {
    id: string;
    role: MemberRole['value'];
    projectId: string;
  };
};

export type TAuthzUserWithOptionalMembership = TAuthzUser & {
  member?: {
    id: string;
    role: MemberRole['value'];
    projectId: string;
  };
};
