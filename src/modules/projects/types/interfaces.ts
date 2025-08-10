import {
  Project,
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
  getById(id: Project['id']): ProjectModelOut;
  getAllForUser(userId: string): ProjectsModelOut;
}

export interface IProjectsService {
  create(
    data: ProjectModelIn,
    creatorId: Project['creatorId'],
  ): ProjectModelOut;
  update(data: Partial<ProjectModelIn>, id: Project['id']): ProjectModelOut;
  delete(id: Project['id']): ProjectModelOut;
  getById(id: Project['id']): ProjectModelOut;
  getAllForUser(userId: string): ProjectsModelOut;
}

export interface IProjectsController {
  create(
    data: RequestCreateProjectDto,
    creatorId: Project['creatorId'],
  ): ResponseProjectDto;
  update(data: RequestUpdateProjectDto, id: Project['id']): ResponseProjectDto;
  delete(id: Project['id']): ResponseProjectDto;
  getById(id: Project['id']): ResponseProjectDto;
  getAllForUser(userId: string): ResponseProjectDto;
}
