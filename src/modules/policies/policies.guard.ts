import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import {
  EXTRA_INFO_ABOUT_USER_KEY,
  POLICIES_METADATA_KEY,
  TPoliciesMetadata,
} from 'src/common';
import { TExtraInfoAboutUser, TMetadata } from 'src/common';
import { Request } from 'express';
import { PrismaService } from '../prisma/prisma.service';
import { PoliciesService } from './policies.service';

@Injectable()
export class PoliciesGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly prisma: PrismaService,
    private readonly policies: PoliciesService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context
      .switchToHttp()
      .getRequest<
        Request<
          Record<string, string>,
          Record<string, string>,
          Record<string, string>
        >
      >();

    // check user data that decoded from request
    const user = req.user as { id: string };

    if (!user || typeof user !== 'object' || !('id' in user)) return false;

    const metadata: TMetadata = {
      user: user,
      body: req.body,
      param: req.params,
    };

    const policiesMetadata =
      this.reflector.getAllAndOverride<TPoliciesMetadata>(
        POLICIES_METADATA_KEY,
        [context.getHandler(), context.getClass()],
      );

    // check if contains policies handlers
    if (!policiesMetadata && policiesMetadata) return true;

    // check if controller class or its handler contains handler to get more info about user
    const extraInfoHandler =
      this.reflector.getAllAndOverride<TExtraInfoAboutUser>(
        EXTRA_INFO_ABOUT_USER_KEY,
        [context.getHandler(), context.getClass()],
      );

    // check if they have handlers
    if (extraInfoHandler) {
      const userWithExtraInfo = await extraInfoHandler(this.prisma, metadata);
      return policiesHandler(this.policies.createRuleFor(userWithExtraInfo));
    }
    return policiesHandler(this.policies.createRuleFor(metadata.user));
  }
}
