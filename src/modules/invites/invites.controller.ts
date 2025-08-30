import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  IInviteController,
  TDtoInvite,
  TDtoInvites,
  TDtoInviteWithState,
  TInvite,
} from './types';
import {
  CreateInviteDto,
  UpdateInviteApprovalDto,
  UpdateInviteDto,
} from './invite.dto';
import { InvitesService } from './invites.service';
import { I18nService } from 'nestjs-i18n';
import { InvitesGuard } from './invtes.guard';
import { AccBy, Member, Policies } from 'src/common';
import { Prisma } from '@prisma/client';
import { GetMemberInterceptor } from 'src/common/interceptors';

@Controller('invites')
@UseGuards(InvitesGuard)
export class InvitesController implements IInviteController {
  constructor(
    private readonly service: InvitesService,
    private readonly i18n: I18nService,
  ) {}

  @Patch('approval/project/:projectId/:inviteId')
  @Policies('update', 'Invite', { field: 'state' })
  async updateStateByInviteId(
    @Param('inviteId') inviteId: TInvite['id'],
    @Body() data: UpdateInviteApprovalDto,
  ): TDtoInvite {
    const invite = await this.service.updateStateByInviteId(inviteId, {
      value: data.state,
    });

    return {
      messsage: this.i18n.t('invite.success.update'),
      data: invite,
    };
  }

  @Post('project/:projectId/user/:userId')
  @Policies('create', 'Invite')
  @UseInterceptors(GetMemberInterceptor)
  async create(
    @Body() data: CreateInviteDto,
    @Param('projectId') projectId: TInvite['projectId'],
    @Param('userId') inviteeId: TInvite['inviteeId'],
    @Member('id') inviterId: TInvite['inviterId'],
  ): TDtoInvite {
    const invite = await this.service.create({
      projectId,
      inviteeId,
      roleValue: data.role,
      inviterId,
    });

    return {
      messsage: this.i18n.t('invite.success.create'),
      data: invite,
    };
  }

  @Get('/user/:userId')
  @Policies('read', 'Invite', { accBy: true, skepTarget: true })
  async getInvitesByUserId(
    @Param('userId') userId: TInvite['inviteeId'],
    @AccBy() accBy: Prisma.InviteWhereInput,
  ): TDtoInvites {
    const invites = await this.service.getInvitesByUserId(userId, {
      repo: { where: accBy },
    });

    return {
      messsage: this.i18n.t('invite.success.find'),
      data: invites,
    };
  }

  @Get('project/:projectId')
  @Policies('read', 'Invite', { accBy: true, skepTarget: true })
  async getInvitesByProjectId(
    @Param('projectId') projectId: TInvite['projectId'],
    @AccBy() accBy: Prisma.InviteWhereInput,
  ): TDtoInvites {
    const invites = await this.service.getInvitesByProjectId(projectId, {
      repo: { where: accBy },
    });

    return {
      messsage: this.i18n.t('invite.success.find'),
      data: invites,
    };
  }

  @Delete('project/:projectId/:inviteId')
  @Policies('delete', 'Invite')
  async deleteByInviteId(
    @Param('inviteId') inviteId: TInvite['id'],
  ): TDtoInvite {
    const invite = await this.service.deleteByInviteId(inviteId);

    return {
      messsage: this.i18n.t('invite.success.delete'),
      data: invite,
    };
  }

  @Patch('project/:projectId/:inviteId')
  @Policies('update', 'Invite', {
    field: 'data',
  })
  async updateByInviteId(
    @Param('inviteId') inviteId: TInvite['id'],
    @Body() data: UpdateInviteDto,
  ): TDtoInvite {
    const invite = await this.service.updateByInviteId(inviteId, {
      value: data.role,
    });

    return {
      messsage: this.i18n.t('invite.success.update'),
      data: invite,
    };
  }

  @Get('project/:projectId/:inviteId')
  @Policies('read', 'Invite', { accBy: true })
  async getInviteByInviteIdWithState(
    inviteId: TInvite['id'],
    accBy: Prisma.InviteWhereInput,
  ): TDtoInviteWithState {
    const invite = await this.service.getInviteByInviteIdWithState(inviteId, {
      repo: { where: accBy },
    });

    return {
      messsage: this.i18n.t('invite.success.find'),
      data: invite,
    };
  }
}
