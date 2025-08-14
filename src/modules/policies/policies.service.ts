import { AbilityBuilder } from '@casl/ability';
import { Injectable } from '@nestjs/common';
import { AppAbility, IPoliciesService, User } from './types';
import { createPrismaAbility } from '@casl/prisma';

@Injectable()
export class PoliciesService implements IPoliciesService {
  createRuleFor(user: User): AppAbility {
    const { can, build } = new AbilityBuilder<AppAbility>(createPrismaAbility);

    if (user.members && user.members[0] && user.members[0].role?.role) {
      if (user?.members[0]?.role.role == 'MANAGER') {
        can('update', 'Member');
      }
      console.log(user.members[0].role);
    }
    return build();
  }
}
