import { ExtractSubjectType } from '@casl/ability';
import { ModuleRef } from '@nestjs/core';
import { User } from '@prisma/client';
import { AppAbility, TActions, TAppSubjects } from 'src/modules/policies/types';
import { PrismaService } from 'src/modules/prisma/prisma.service';

export type TMetadata = {
  param: Record<string, string>;
  body: Record<string, string>;
  user: { id: string };
};

export type TExtraInfoAboutUser = (
  repo: PrismaService,
  metadata: TMetadata,
) => Promise<User>;

export type TPoliciesHandler = (ability: AppAbility) => boolean;

export interface IResponse<T> {
  messsage: string;
  data: T;
}

export type TPoliciesHook<R = unknown> = (
  moduleRef: ModuleRef,
  metadata: TMetadata,
) => R;

export type TPoliciesMetadata<Target = unknown, User = unknown> = {
  info: {
    action: TActions;
    subject: ExtractSubjectType<TAppSubjects>;
  };
  hooks: {
    user: TPoliciesHook<User> | undefined;
    target: TPoliciesHook<Target> | undefined;
  };
};
