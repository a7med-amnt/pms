import { AbilityBuilder } from '@casl/ability';
import { Injectable } from '@nestjs/common';
import { AppAbility, IPoliciesService, TAuthzUser } from './types';
import { createPrismaAbility } from '@casl/prisma';
import { MEMBER_ROLE } from '../member-roles/constants';
import { USER } from '../users/constants';

@Injectable()
export class PoliciesService implements IPoliciesService {
  defineAbilityFor(user: TAuthzUser): AppAbility {
    const { can, build } = new AbilityBuilder<AppAbility>(createPrismaAbility);

    // superuser
    if (user.role == USER.ROLE.VALUES.SUPERUSER) {
      can('manage', 'all');
    }

    // user
    if (user.role == USER.ROLE.VALUES.USER) {
      // user entity
      can('update', 'User', { id: user.id });
      can('delete', 'User', { id: user.id });

      // invite entity
      can('read', 'Invite', { inviteeId: user.id });
      can('update', 'Invite', { inviteeId: user.id });

      // project entity
      can('create', 'Projcet');
    }

    // check membership role if exists
    if (!user.currentMembership?.role) return build();

    // manager membership
    if (user.currentMembership.role == MEMBER_ROLE.ROLE.VALUES.MANAGER) {
      // project entity
      can('manage', 'Projcet', { id: user.currentMembership.projectId });

      // task entity
      can('manage', 'Task', { projectId: user.currentMembership.projectId });

      // invite entity
      can('manage', 'Invite', { projectId: user.currentMembership.projectId });

      // member entity
      can('manage', 'Member', { projectId: user.currentMembership.projectId });
    }

    // editor membership
    if (user.currentMembership.role == MEMBER_ROLE.ROLE.VALUES.EDITOR) {
      // project entity
      can('read', 'Projcet', { id: user.currentMembership.projectId });

      // task entity
      can('read', 'Task', { projectId: user.currentMembership.id });
      can('update', 'Task', { assigneeId: user.currentMembership.id });

      // member entity
      can('read', 'Member', { projectId: user.currentMembership.projectId });
    }

    return build();
  }
}
