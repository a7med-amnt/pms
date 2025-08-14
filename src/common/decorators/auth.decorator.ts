import { SetMetadata } from '@nestjs/common';
import {
  PUBLIC_API_KEY,
  TExtraInfoAboutUser,
  TPoliciesHook,
  TPoliciesMetadata,
} from '../';
import { POLICIES_HANDLER_KEY, EXTRA_INFO_ABOUT_USER_KEY } from 'src/common';
import { TActions, TAppSubjects } from 'src/modules/policies/types';

export function Public() {
  return SetMetadata(PUBLIC_API_KEY, true);
}

export function Policies(
  action: TActions,
  subject: TAppSubjects,
  targetHandler: TPoliciesHook,
  userInfo: TPoliciesHook,
) {
  SetMetadata<string, TPoliciesMetadata>(POLICIES_HANDLER_KEY, [
    { action, subject },
    targetHandler,
    userInfo,
  ]);
}

export const GetExtraInfoAboutUser = (handler: TExtraInfoAboutUser) =>
  SetMetadata(EXTRA_INFO_ABOUT_USER_KEY, handler);
