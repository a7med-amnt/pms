import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
} from '@nestjs/common';
import { IMemberController } from './types/interfaces';
import { UpdateMemberDto } from './members.dto';
import { ResponseMemberDto, Member } from './types/entities';
import { MemberService } from './members.service';
import { I18nService } from 'nestjs-i18n';

@Controller('members')
export class MemberController implements IMemberController {
  constructor(
    private readonly service: MemberService,
    private readonly i18n: I18nService,
  ) {}

  @Patch('/project/:projectId/:memberId')
  async update(
    @Body() data: UpdateMemberDto,
    @Param('memberId', ParseUUIDPipe) memberId: Member['id'],
    @Param('projectId', ParseUUIDPipe) projectId: Member['id'],
  ): ResponseMemberDto {
    const member = await this.service.update(data, memberId, projectId);
    return {
      messsage: this.i18n.t('member.success.update'),
      data: member,
    };
  }

  @Delete('project/:projectId/:memberId')
  async delete(
    @Param('memberId', ParseUUIDPipe) memberId: Member['id'],
    @Param('projectId', ParseUUIDPipe) projectId: Member['id'],
  ): ResponseMemberDto {
    const member = await this.service.delete(memberId, projectId);
    return { messsage: this.i18n.t('member.success.delete'), data: member };
  }

  @Get('project/:projectId/:memberId')
  async getMember(memberId: Member['inviteeId']): ResponseMemberDto {
    const member = await this.service.getMember(memberId);
    return { messsage: this.i18n.t('member.success.find'), data: member };
  }

  @Get('/project/:projectId')
  async getMembersForProject(
    @Param('projectId', ParseUUIDPipe) projectId: Member['projectId'],
  ): ResponseMemberDto {
    const members = await this.service.getMembersForProject(projectId);
    return { messsage: this.i18n.t('member.success.find'), data: members };
  }
}
