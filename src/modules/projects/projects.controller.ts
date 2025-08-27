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
import { IProjectsController } from './types/interfaces';
import { Prisma, Project } from '@prisma/client';
import { ResponseProjectDto } from './types/entities';
import { CreateProjectDto, UpdateProjectDto } from './project.dto';
import { AccBy, Policies, UserId } from 'src/common';
import { ProjectsService } from './projects.service';
import { I18nService } from 'nestjs-i18n';
import { ProjectsGuard } from './projects.guard';

@UseGuards(ProjectsGuard)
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

  @Patch(':projectId')
  @Policies('update', 'Projcet')
  async update(
    @Body() data: UpdateProjectDto,
    @Param('projectId', ParseUUIDPipe) id: Project['id'],
  ): ResponseProjectDto {
    const project = await this.service.update(data, id);
    return { messsage: this.i18n.t('project.success.update'), data: project };
  }

  @Delete(':projectId')
  @Policies('update', 'Projcet')
  async delete(
    @Param('projectId', ParseUUIDPipe) id: Project['id'],
  ): ResponseProjectDto {
    const project = await this.service.delete(id);
    return { messsage: this.i18n.t('project.success.delete'), data: project };
  }

  @Get(':projectId')
  @Policies('read', 'Projcet', { skepTarget: true, accBy: true })
  async getById(
    @Param('projectId', ParseUUIDPipe) id: Project['id'],
    @AccBy() accBy: Prisma.ProjectWhereInput,
  ): ResponseProjectDto {
    const project = await this.service.getById(id, { accBy });
    return { messsage: this.i18n.t('project.success.find'), data: project };
  }

  @Get('user/:userId')
  @Policies('read', 'Projcet', { skepTarget: true, accBy: true })
  async getAllForUser(
    @Param('userId', ParseUUIDPipe) userId: string,
    @AccBy() accBy: Prisma.ProjectWhereInput,
  ): ResponseProjectDto {
    const project = await this.service.getAllForUser(userId, accBy);
    return { messsage: this.i18n.t('project.success.find'), data: project };
  }
}
