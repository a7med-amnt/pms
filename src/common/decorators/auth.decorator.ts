import { SetMetadata } from '@nestjs/common';
import { PUBLIC_API_KEY, TExtraInfoAboutUser, TPoliciesMetadata } from '../';
import { POLICIES_METADATA_KEY, EXTRA_INFO_ABOUT_USER_KEY } from 'src/common';

export function Public() {
  return SetMetadata(PUBLIC_API_KEY, true);
}

export function Policies(
  action: TPoliciesMetadata['info']['action'],
  subject: TPoliciesMetadata['info']['subject'],
  userHook?: TPoliciesMetadata['hooks']['user'],
  targetHook?: TPoliciesMetadata['hooks']['target'],
) {
  return SetMetadata<string, TPoliciesMetadata>(POLICIES_METADATA_KEY, {
    info: { action, subject },
    hooks: { user: userHook, target: targetHook },
  });
}

export const GetExtraInfoAboutUser = (handler: TExtraInfoAboutUser) =>
  SetMetadata(EXTRA_INFO_ABOUT_USER_KEY, handler);
