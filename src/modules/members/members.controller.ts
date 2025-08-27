import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { IMemberController } from './types/interfaces';
import { UpdateMemberDto } from './members.dto';
import { ResponseMemberDto, Member } from './types/entities';
import { MemberService } from './members.service';
import { I18nService } from 'nestjs-i18n';
import { AccBy, Policies } from 'src/common';
import { Prisma } from '@prisma/client';
import { MembersGuard } from './members.guard';

@UseGuards(MembersGuard)
@Controller('members')
export class MemberController implements IMemberController {
  constructor(
    private readonly service: MemberService,
    private readonly i18n: I18nService,
  ) {}

  @Patch('/project/:projectId/:memberId')
  @Policies('update', 'Member')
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
  @Policies('delete', 'Member')
  async delete(
    @Param('memberId', ParseUUIDPipe) memberId: Member['id'],
    @Param('projectId', ParseUUIDPipe) projectId: Member['id'],
  ): ResponseMemberDto {
    const member = await this.service.delete(memberId, projectId);
    return { messsage: this.i18n.t('member.success.delete'), data: member };
  }

  @Get('project/:projectId/:memberId')
  @Policies('read', 'Member', { accBy: true })
  async getMember(
    @Param('memberId') memberId: Member['inviteeId'],
    @AccBy() accBy: Prisma.MemberWhereInput,
  ): ResponseMemberDto {
    const member = await this.service.getMember(memberId, { accBy });
    return { messsage: this.i18n.t('member.success.find'), data: member };
  }

  @Get('/project/:projectId')
  @Policies('read', 'Member', { accBy: true })
  async getMembersForProject(
    @Param('projectId', ParseUUIDPipe) projectId: Member['projectId'],
    @AccBy() accBy: Prisma.MemberWhereInput,
  ): ResponseMemberDto {
    const members = await this.service.getMembersForProject(projectId, {
      accBy,
    });
    return { messsage: this.i18n.t('member.success.find'), data: members };
  }
}
