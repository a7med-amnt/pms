import { SetMetadata } from '@nestjs/common';
import { NO_POLICIES_KEY, PUBLIC_API_KEY, TPoliciesMetadata } from '../';
import { POLICIES_METADATA_KEY } from 'src/common';

export function Public() {
  return SetMetadata(PUBLIC_API_KEY, true);
}

export function NoPolicies() {
  return SetMetadata(NO_POLICIES_KEY, true);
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
