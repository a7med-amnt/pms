import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { IMemberController } from './types/interfaces';
import { CreateMemberDto, UpdateMemberDto } from './members.dto';
import { ResponseMemberDto, Member } from './types/entities';
import { MemberService } from './members.service';
import { I18nService } from 'nestjs-i18n';
import { GetExtraInfoAboutUser, Policies, UserId } from 'src/common';
import { PoliciesGuard } from '../policies/policies.guard';

@Controller('members')
export class MemberController implements IMemberController {
  constructor(
    private readonly service: MemberService,
    private readonly i18n: I18nService,
  ) {}

  @Post()
  async create(
    @Body()
    data: CreateMemberDto,
    @UserId() userId: string,
  ): ResponseMemberDto {
    const member = await this.service.create({ ...data, userId });

    return {
      messsage: this.i18n.t('member.success.create'),
      data: member,
    };
  }

  @GetExtraInfoAboutUser(async (repo, { user: { id }, body }) => {
    const eUser = await repo.user.findUniqueOrThrow({
      where: { id },
      include: {
        members: {
          where: { inviteeId: id, projectId: body.projectId },
          include: { role: true },
        },
      },
    });
    // console.log(eUser);
    return eUser;
  })
  @Policies((ab) => ab.can('update', 'Member'))
  @UseGuards(PoliciesGuard)
  @Patch(':memberId')
  async update(
    @Body() data: UpdateMemberDto,
    @Param('memberId', ParseUUIDPipe) memberId: Member['id'],
  ): ResponseMemberDto {
    const member = await this.service.update(data, memberId);
    return {
      messsage: this.i18n.t('member.success.update'),
      data: member,
    };
  }

  @Delete(':memberId')
  async delete(
    @Param('memberId', ParseUUIDPipe) memberId: Member['id'],
  ): ResponseMemberDto {
    const member = await this.service.delete(memberId);
    return { messsage: this.i18n.t('member.success.delete'), data: member };
  }

  @Get(':memberId')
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
