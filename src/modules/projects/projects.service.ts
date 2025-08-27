import { Injectable } from '@nestjs/common';
import { IProjectsService } from './types/interfaces';
import { Prisma, Project } from '@prisma/client';
import {
  ProjectModelIn,
  ProjectModelOut,
  ProjectsModelOut,
} from './types/entities';
import { ProjectsRepo } from './projects.repo';
import { I18nService } from 'nestjs-i18n';

@Injectable()
export class ProjectsService implements IProjectsService {
  constructor(
    private readonly repo: ProjectsRepo,
    private readonly i18n: I18nService,
  ) {}

  async create(
    data: ProjectModelIn,
    creatorId: Project['creatorId'],
  ): ProjectModelOut {
    return await this.repo.create(data, creatorId);
  }

  async update(
    data: Partial<ProjectModelIn>,
    id: Project['id'],
  ): ProjectModelOut {
    return await this.repo.update(data, id);
  }

  async delete(id: Project['id']): ProjectModelOut {
    return await this.repo.delete(id);
  }

  async getById(
    id: Project['id'],
    ops?: { accBy: Prisma.ProjectWhereInput },
  ): ProjectModelOut {
    return await this.repo.getById(id, ops);
  }

  async getAllForUser(
    userId: string,
    ops?: Prisma.ProjectWhereInput,
  ): ProjectsModelOut {
    return await this.repo.getAllForUser(userId, ops);
  }
}
