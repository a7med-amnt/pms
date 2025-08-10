import { Project } from '@prisma/client';
import { IResponse } from 'src/types/interfaces';
import { CreateProjectDto, UpdateProjectDto } from '../project.dto';

export { type Project };
export type ResponseProjectDto = Promise<IResponse<Project | Project[]>>;
export type RequestCreateProjectDto = CreateProjectDto;
export type RequestUpdateProjectDto = UpdateProjectDto;

export type ProjectModelOut = Promise<Project>;
export type ProjectsModelOut = Promise<Project[]>;
export type ProjectModelIn = Pick<Project, 'name' | 'description'>;
