import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { ModuleRef, Reflector } from '@nestjs/core';
import { POLICIES_METADATA_KEY, TPoliciesMetadata } from 'src/common';
import { TMetadata } from 'src/common';
import { Request } from 'express';
import { PrismaService } from '../prisma/prisma.service';
import { PoliciesService } from './policies.service';
import { TAuthzUser, TModels } from './types';
import { subject as caslSubject } from '@casl/ability';
import { Observable } from 'rxjs';

@Injectable()
export class PoliciesGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly prisma: PrismaService,
    private readonly policies: PoliciesService,
    private readonly moduleRef: ModuleRef,
  ) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    return true;
  }
}

/**
 * async canActivate(context: ExecutionContext): boolean | Promise<boolean> {
    return true;
    const req = context
      .switchToHttp()
      .getRequest<
        Request<
          Record<string, string>,
          Record<string, string>,
          Record<string, string>
        >
      >();

    const user = req.user as { id: string; role: string };

    const metadata: TMetadata = {
      user: user,
      body: req.body,
      param: req.params,
    };

    const policiesMetadata: TPoliciesMetadata<
      Promise<TModels[keyof TModels]>,
      Promise<TAuthzUser>
    > = this.reflector.getAllAndOverride(POLICIES_METADATA_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // check if contains metadata
    if (!policiesMetadata) return true;
    const action = policiesMetadata.info.action;
    const subject = policiesMetadata.info.subject;
    const userHook = policiesMetadata.hooks.user;
    const targetHook = policiesMetadata.hooks.target;

    // check if contains userInfo CB
    if (userHook) {
      const userInfo = await userHook(this.moduleRef, metadata);
      const ability = this.policies.defineAbilityFor(userInfo);

      // check if need subject/target
      const rules = ability.rulesFor(action, subject);
      if (rules.some((rule) => !!rule.conditions)) {
        // check if contains target hook
        if (targetHook) {
          const target = await targetHook(this.moduleRef, metadata);
          return ability.can(
            action,
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            caslSubject(subject as any, target as any),
          );
        } else {
          console.log('need target');
          return false;
        }
      } else {
        return ability.can(action, subject);
      }
    }

    const ability = this.policies.defineAbilityFor(user);

    // check if need subject/target
    const rules = ability.rulesFor(action, subject);
    if (rules.some((rule) => !!rule.conditions)) {
      // check if contains target hook
      if (targetHook) {
        const target = await targetHook(this.moduleRef, metadata);
        return ability.can(
          action,
          // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          caslSubject(subject as any, target as any),
        );
      } else {
        console.log('need target');
        return false;
      }
    }
  }
 */
