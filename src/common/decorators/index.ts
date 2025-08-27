import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { type Member as TMember } from 'src/modules/members/types/entities';
import { User } from 'src/modules/users/types/entities';

export * from './auth.decorator';

export const UserId = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const user = ctx.switchToHttp().getRequest<Request>().user as User;
    return user.id;
  },
);

export const Member = createParamDecorator(
  (key: string, ctx: ExecutionContext) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    const member = ctx.switchToHttp().getRequest().member as TMember;
    if (!member) throw new Error('member not found in req');
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return member[key];
  },
);
