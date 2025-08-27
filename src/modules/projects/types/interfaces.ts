import { Prisma } from '@prisma/client';
import {
  TProject as Project,
  ProjectModelIn,
  ProjectModelOut,
  ProjectsModelOut,
  RequestCreateProjectDto,
  RequestUpdateProjectDto,
  ResponseProjectDto,
} from './entities';

export interface IProjectsRepo {
  create(
    data: ProjectModelIn,
    creatorId: Project['creatorId'],
  ): ProjectModelOut;
  update(data: ProjectModelIn, id: Project['id']): ProjectModelOut;
  delete(id: Project['id']): ProjectModelOut;
  getById(
    id: Project['id'],
    ops?: { accBy?: Prisma.ProjectWhereInput },
  ): ProjectModelOut;
  getAllForUser(
    userId: string,
    ops: Prisma.ProjectWhereInput,
  ): ProjectsModelOut;
}

export interface IProjectsService {
  create(
    data: ProjectModelIn,
    creatorId: Project['creatorId'],
  ): ProjectModelOut;
  update(data: Partial<ProjectModelIn>, id: Project['id']): ProjectModelOut;
  delete(id: Project['id']): ProjectModelOut;
  getById(
    id: Project['id'],
    ops?: { accBy?: Prisma.ProjectWhereInput },
  ): ProjectModelOut;
  getAllForUser(
    userId: string,
    ops?: Prisma.ProjectWhereInput,
  ): ProjectsModelOut;
}

export interface IProjectsController {
  create(
    data: RequestCreateProjectDto,
    creatorId: Project['creatorId'],
  ): ResponseProjectDto;
  update(data: RequestUpdateProjectDto, id: Project['id']): ResponseProjectDto;
  delete(id: Project['id']): ResponseProjectDto;
  getById(
    id: Project['id'],
    accBy: Prisma.ProjectWhereInput,
  ): ResponseProjectDto;
  getAllForUser(userId: string, ...args: any): ResponseProjectDto;
}
