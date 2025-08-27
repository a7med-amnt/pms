import {
  createParamDecorator,
  ExecutionContext,
  SetMetadata,
} from '@nestjs/common';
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
  {
    skepTarget,
    accBy,
    field,
  }: { skepTarget?: boolean; accBy?: boolean; field?: string } = {},
) {
  return SetMetadata<string, TPoliciesMetadata>(POLICIES_METADATA_KEY, {
    info: {
      action,
      subject,
      field,
    },
    options: { skepTarget, accBy },
  });
}

// to extract accessableBy query
export const AccBy = createParamDecorator((_, ctx: ExecutionContext): any => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
  const accBy = ctx.switchToHttp().getRequest().accBy;

  if (!accBy) throw new Error('no accessableBy info found');

  return accBy;
});
