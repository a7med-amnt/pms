import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import {
  ITaskRepo,
  TModelTask,
  TModelTaskRepoCreateIn,
  TModelTaskRepoUpdateIn,
  TModelTasks,
  TRepoOptions,
  TTask,
} from './types';
import { PrismaService } from '../prisma/prisma.service';
import { I18nService } from 'nestjs-i18n';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class TasksRepo implements ITaskRepo {
  constructor(
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService,
  ) {}

  async create(data: TModelTaskRepoCreateIn): TModelTask {
    try {
      return await this.prisma.task.create({ data });
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async updateById(
    taskId: TTask['id'],
    data: TModelTaskRepoUpdateIn,
  ): TModelTask {
    const { state, assigneeId, ...rest } = data;
    try {
      return await this.prisma.task.update({
        data: {
          ...(state ? { taskState: { connect: { value: state } } } : {}),
          ...(assigneeId ? { assignee: { connect: { id: assigneeId } } } : {}),
          ...rest,
        },
        where: { id: taskId },
      });
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async deleteById(taskId: TTask['id']): TModelTask {
    try {
      return await this.prisma.task.delete({ where: { id: taskId } });
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getById(taskId: TTask['id'], options: TRepoOptions = {}): TModelTask {
    try {
      return await this.prisma.task.findUniqueOrThrow({
        where: { id: taskId, AND: [{ ...options.where }] },
      });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        'P2025' === error.code
      ) {
        throw new NotFoundException(this.i18n.t('task.error.not_found'));
      }
      console.error(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getByProjectId(
    projectId: TTask['projectId'],
    options: TRepoOptions = {},
  ): TModelTasks {
    try {
      return await this.prisma.task.findMany({
        where: { projectId, AND: [{ ...options.where }] },
      });
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getByMemberId(
    memberId: TTask['assigneeId'],
    options: TRepoOptions = {},
  ): TModelTasks {
    try {
      return await this.prisma.task.findMany({
        where: { assigneeId: memberId, AND: [{ ...options.where }] },
      });
    } catch (error) {
      console.error(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }
}
