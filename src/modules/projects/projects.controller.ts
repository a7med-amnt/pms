import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { IProjectsController } from './types/interfaces';
import { Project } from '@prisma/client';
import { ResponseProjectDto } from './types/entities';
import { CreateProjectDto, UpdateProjectDto } from './project.dto';
import { NoPolicies, Policies, UserId } from 'src/common';
import { ProjectsService } from './projects.service';
import { I18nService } from 'nestjs-i18n';
import { MemberService } from '../members/members.service';

@Controller('projects')
export class ProjectsController implements IProjectsController {
  constructor(
    private readonly service: ProjectsService,
    private readonly i18n: I18nService,
  ) {}

  @Post()
  @Policies('create', 'Projcet')
  async create(
    @Body()
    data: CreateProjectDto,
    @UserId() creatorId: Project['creatorId'],
  ): ResponseProjectDto {
    const project = await this.service.create(data, creatorId);
    return {
      messsage: this.i18n.t('project.success.create'),
      data: project,
    };
  }

  @Patch(':id')
  @Policies(
    'update',
    'Projcet',
    async (moduleRef, meta) => {
      const serv = moduleRef.get<MemberService>(MemberService, {
        strict: false,
      });
      const member = await serv.getMemberByUserIdAndProjectIdWithRole(
        meta.user.id,
        meta.param.id,
      );

      return {
        ...meta.user,
        currentMembership: {
          id: member.id,
          role: member.role.value,
          projectId: member.projectId,
        },
      };
    },
    async (modref, meta) => {
      const serv = modref.get<ProjectsService>(ProjectsService, {
        strict: false,
      });
      const target = await serv.getById(meta.param.id);
      return target;
    },
  )
  async update(
    @Body() data: UpdateProjectDto,
    @Param('id', ParseUUIDPipe) id: Project['id'],
  ): ResponseProjectDto {
    const project = await this.service.update(data, id);
    return { messsage: this.i18n.t('project.success.update'), data: project };
  }

  @Delete(':id')
  async delete(
    @Param('id', ParseUUIDPipe) id: Project['id'],
  ): ResponseProjectDto {
    const project = await this.service.delete(id);
    return { messsage: this.i18n.t('project.success.delete'), data: project };
  }

  @Get(':id')
  async getById(
    @Param('id', ParseUUIDPipe) id: Project['id'],
  ): ResponseProjectDto {
    const project = await this.service.getById(id);
    return { messsage: this.i18n.t('project.success.find'), data: project };
  }

  @Get('user/:userId')
  @NoPolicies()
  async getAllForUser(
    @Param('userId', ParseUUIDPipe) userId: string,
  ): ResponseProjectDto {
    const project = await this.service.getAllForUser(userId);
    return { messsage: this.i18n.t('project.success.find'), data: project };
  }
}
