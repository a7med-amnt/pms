import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { ModuleRef, Reflector } from '@nestjs/core';
import {
  NO_POLICIES_KEY,
  POLICIES_METADATA_KEY,
  TPoliciesMetadata,
} from 'src/common';
import { TMetadata } from 'src/common';
import { Request } from 'express';
import { PrismaService } from '../prisma/prisma.service';
import { PoliciesService } from './policies.service';
import { TAuthzUser, TModels } from './types';
import { subject as caslSubject } from '@casl/ability';

@Injectable()
export class PoliciesGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly prisma: PrismaService,
    private readonly policies: PoliciesService,
    private readonly moduleRef: ModuleRef,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    // if need policies
    const noPolicies = this.reflector.getAllAndOverride<boolean | undefined>(
      NO_POLICIES_KEY,
      [context.getHandler(), context.getClass()],
    );
    const policiesMetadata:
      | TPoliciesMetadata<Promise<TModels[keyof TModels]>, Promise<TAuthzUser>>
      | undefined = this.reflector.getAllAndOverride(POLICIES_METADATA_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (noPolicies === true && !policiesMetadata) return true;

    if (!policiesMetadata) return false;

    const req = context
      .switchToHttp()
      .getRequest<
        Request<
          Record<string, string>,
          Record<string, string>,
          Record<string, string>
        >
      >();

    const user = req.user as TAuthzUser;

    const metadata: TMetadata = {
      user: user,
      body: req.body,
      param: req.params,
    };

    const action = policiesMetadata.info.action;
    const subject = policiesMetadata.info.subject;
    const userHook = policiesMetadata.hooks.user;
    const targetHook = policiesMetadata.hooks.target;

    // check if contians user hook to init ability
    if (userHook) {
      const userInfo = await userHook(this.moduleRef, metadata);
      const ability = this.policies.defineAbilityFor(userInfo);

      // check if need subject/target
      const rules = ability.rulesFor(action, subject);
      if (!rules.some((rule) => !rule.conditions || rule.action == 'read')) {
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

    // init ability with default user info
    const ability = this.policies.defineAbilityFor(user);

    // check if need subject/target
    const rules = ability.rulesFor(action, subject);

    if (!rules.some((rule) => !rule.conditions)) {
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
    } else return ability.can(action, subject);
  }
}
