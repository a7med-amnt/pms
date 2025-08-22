import { Body, Controller, Param, Post } from '@nestjs/common';
import { IInviteController, TDtoInvite, TDtoInvites, TInvite } from './types';
import { CreateInviteDto, UpdateInviteDto } from './invite.dto';
import { InvitesService } from './invites.service';
import { I18nService } from 'nestjs-i18n';

@Controller('invites')
export class InvitesController implements IInviteController {
  constructor(
    private readonly service: InvitesService,
    private readonly i18n: I18nService,
  ) {}

  @Post('project/:projectId/user/:userId')
  async create(
    @Body() data: CreateInviteDto,
    @Param('projectId') projectId: TInvite['projectId'],
    @Param('userId') inviteeId: TInvite['inviteeId'],
  ): TDtoInvite {
    const invite = await this.service.create({
      projectId,
      inviteeId,
      roleValue: data.role,
      inviterId: null,
    });

    return {
      messsage: this.i18n.t('invite.success.create'),
      data: invite,
    };
  }
  getInvitesByUserId(userId: TInvite['inviteeId']): TDtoInvites {
    throw new Error('Method not implemented.');
  }
  getInvitesByProjectId(projectId: TInvite['projectId']): TDtoInvites {
    throw new Error('Method not implemented.');
  }
  deleteByInviteId(inviteId: TInvite['id']): TDtoInvite {
    throw new Error('Method not implemented.');
  }
  updateByInviteId(inviteId: TInvite['id'], data: UpdateInviteDto): TDtoInvite {
    throw new Error('Method not implemented.');
  }
}
