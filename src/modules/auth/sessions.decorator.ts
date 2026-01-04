import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { SESSION } from './constants';

export const SessionToken = createParamDecorator((_, ctx: ExecutionContext) => {
  const sessionTokenCookie = ctx.switchToHttp().getRequest<Request>().cookies[
    SESSION.SESSION_TOKEN_COOKIE_NAME
  ] as string | undefined;

  try {
    if (!sessionTokenCookie) throw new Error();
  } catch (error) {
    console.error(error);
    throw new Error();
  }
});
