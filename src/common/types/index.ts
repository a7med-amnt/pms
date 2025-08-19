import { ExtractSubjectType } from '@casl/ability';
import { ModuleRef } from '@nestjs/core';
import { TActions, TAppSubjects, TAuthzUser } from 'src/modules/policies/types';

export type TMetadata = {
  param: Record<string, string>;
  body: Record<string, string>;
  user: TAuthzUser;
};

export interface IResponse<T> {
  messsage: string;
  data: T;
}

export type TPoliciesHook<R = unknown> = (
  moduleRef: ModuleRef,
  metadata: TMetadata,
) => R;

export type TPoliciesMetadata<Target = unknown, User = Promise<TAuthzUser>> = {
  info: {
    action: TActions;
    subject: ExtractSubjectType<TAppSubjects>;
  };
  hooks: {
    user?: TPoliciesHook<User>;
    target?: TPoliciesHook<Target>;
  };
};
