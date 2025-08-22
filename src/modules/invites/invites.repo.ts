import { Injectable, InternalServerErrorException } from '@nestjs/common';
import {
  IInviteRepo,
  TInvite,
  TModelInvite,
  TModelInvites,
  TRepoCreateInviteIn,
  TRepoUpdateInviteApprovalIn,
  TRepoUpdateInviteIn,
} from './types';
import { I18nService } from 'nestjs-i18n';
import { PrismaService } from '../prisma/prisma.service';
import { InviteStatesService } from '../invite-states/invite-states.service';
import { INVITE_STATES } from '../invite-states/constants';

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

  async getInvitesByUserId(userId: TInvite['inviteeId']): TModelInvites {
    try {
      return await this.prisma.invite.findMany({
        where: { inviteeId: userId },
      });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getInvitesByProjectId(projectId: TInvite['projectId']): TModelInvites {
    try {
      return await this.prisma.invite.findMany({ where: { projectId } });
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
      if (inviteState.value == INVITE_STATES.STATE.VALUES.ACCEPT) {
        // get invite
        const invite = await this.prisma.invite.findFirstOrThrow({
          where: { id: inviteId },
        });
        return (
          await this.prisma.$transaction([
            this.prisma.invite.update({
              where: { id: inviteId },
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
      } else if (inviteState.value == INVITE_STATES.STATE.VALUES.REJECT) {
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
}
