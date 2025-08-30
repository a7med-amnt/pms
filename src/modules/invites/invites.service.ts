import { Injectable } from '@nestjs/common';
import {
  IInviteService,
  TInvite,
  TModelInvite,
  TModelInvites,
  TModelInviteWithState,
  TServiceCreateInviteIn,
  TServiceOptions,
  TServiceUpdateInviteApprovalIn,
  TServiceUpdateInviteIn,
} from './types';
import { InvitesRepo } from './invites.repo';
import { InviteStatesService } from '../invite-states/invite-states.service';
import { MemberRolesService } from '../member-roles/member-roles.service';
import { INVITE_STATES } from '../invite-states/constants';

@Injectable()
export class InvitesService implements IInviteService {
  constructor(
    private readonly repo: InvitesRepo,
    private readonly inviteStateService: InviteStatesService,
    private readonly memberRoleService: MemberRolesService,
  ) {}

  async create(data: TServiceCreateInviteIn): TModelInvite {
    // get member role id
    const memberRole = await this.memberRoleService.getByRole(data.roleValue);

    // get invite state id
    const inviteState = await this.inviteStateService.getByValue(
      INVITE_STATES.STATE.VALUES.V0,
    );

    return await this.repo.create({
      inviteeId: data.inviteeId,
      inviterId: data.inviterId,
      projectId: data.projectId,
      roleId: memberRole.id,
      inviteStateId: inviteState.id,
    });
  }

  async getInvitesByUserId(
    userId: TInvite['inviteeId'],
    options: TServiceOptions,
  ): TModelInvites {
    return await this.repo.getInvitesByUserId(userId, options.repo);
  }

  async getInvitesByProjectId(
    projectId: TInvite['projectId'],
    options: TServiceOptions,
  ): TModelInvites {
    return await this.repo.getInvitesByProjectId(projectId, options.repo);
  }

  async deleteByInviteId(inviteId: TInvite['id']): TModelInvite {
    return await this.repo.deleteByInviteId(inviteId);
  }

  async updateByInviteId(
    inviteId: TInvite['id'],
    data: TServiceUpdateInviteIn,
  ): TModelInvite {
    // get member role id
    const memberRole = await this.memberRoleService.getByRole(data.value);

    return await this.repo.updateByInviteId(inviteId, {
      roleId: memberRole.id,
    });
  }

  async updateStateByInviteId(
    inviteId: TInvite['id'],
    data: TServiceUpdateInviteApprovalIn,
  ): TModelInvite {
    // get invite state id
    const inviteState = await this.inviteStateService.getByValue(data.value);

    return await this.repo.updateStateByInviteId(inviteId, {
      inviteStateId: inviteState.id,
    });
  }

  async getInviteByInviteIdWithState(
    inviteId: TInvite['id'],
    options?: TServiceOptions,
  ): TModelInviteWithState {
    return await this.repo.getInviteByIdWithState(inviteId, options?.repo);
  }
}
