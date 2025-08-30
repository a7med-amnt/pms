import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import {
  IInviteRepo,
  TInvite,
  TModelInvite,
  TModelInvites,
  TModelInviteWithState,
  TRepoCreateInviteIn,
  TRepoOptions,
  TRepoUpdateInviteApprovalIn,
  TRepoUpdateInviteIn,
} from './types';
import { I18nService } from 'nestjs-i18n';
import { PrismaService } from '../prisma/prisma.service';
import { InviteStatesService } from '../invite-states/invite-states.service';
import { INVITE_STATES } from '../invite-states/constants';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { INVITE } from './constants';

@Injectable()
export class InvitesRepo implements IInviteRepo {
  constructor(
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService,
    private readonly inviteStateService: InviteStatesService,
  ) {}

  async create(data: TRepoCreateInviteIn): TModelInvite {
    try {
      return await this.prisma.invite.create({ data });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getInvitesByUserId(
    userId: TInvite['inviteeId'],
    options: TRepoOptions,
  ): TModelInvites {
    try {
      return await this.prisma.invite.findMany({
        where: { inviteeId: userId, AND: [{ ...options.where }] },
      });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getInvitesByProjectId(
    projectId: TInvite['projectId'],
    options: TRepoOptions,
  ): TModelInvites {
    try {
      return await this.prisma.invite.findMany({
        where: { projectId, AND: [{ ...options.where }] },
      });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async deleteByInviteId(inviteId: TInvite['id']): TModelInvite {
    try {
      return await this.prisma.invite.delete({ where: { id: inviteId } });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async updateByInviteId(
    inviteId: TInvite['id'],
    data: TRepoUpdateInviteIn,
  ): TModelInvite {
    try {
      return await this.prisma.invite.update({ where: { id: inviteId }, data });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async updateStateByInviteId(
    inviteId: TInvite['id'],
    data: TRepoUpdateInviteApprovalIn,
  ): TModelInvite {
    try {
      // check invite approval
      // get invite state value
      const inviteState = await this.inviteStateService.getById(
        data.inviteStateId,
      );

      // check if accept
      if (inviteState.value == INVITE_STATES.STATE.VALUES.V1) {
        // get invite
        const invite = await this.prisma.invite.findFirstOrThrow({
          where: { id: inviteId },
        });
        return (
          await this.prisma.$transaction([
            this.prisma.invite.update({
              where: {
                id: inviteId,
                inviteState: { is: { value: INVITE.STATE.VALUES.V0 } },
              },
              data: { inviteStateId: data.inviteStateId },
            }),
            this.prisma.member.create({
              data: {
                projectId: invite.projectId,
                inviteeId: invite.inviteeId,
                inviterId: invite.inviterId,
                roleId: invite.roleId,
              },
            }),
          ])
        )[0];
      } else if (inviteState.value == INVITE_STATES.STATE.VALUES.V2) {
        return await this.prisma.invite.update({
          where: { id: inviteId },
          data: { inviteStateId: data.inviteStateId },
        });
      } else
        throw new InternalServerErrorException(
          this.i18n.t('common.database.error'),
        );
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getInviteByIdWithState(
    inviteId: TInvite['id'],
    options: TRepoOptions = { where: {} },
  ): TModelInviteWithState {
    try {
      return await this.prisma.invite.findUniqueOrThrow({
        where: { id: inviteId, AND: [{ ...options.where }] },
        include: { inviteState: true },
      });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        'P2025' == error.code
      ) {
        throw new NotFoundException(this.i18n.t('invite.error.not_found'));
      }
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }
}
