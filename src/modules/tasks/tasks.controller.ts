import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ITaskController, TDtoTask, TDtoTasks, TTask } from './types';
import { Prisma } from '@prisma/client';
import { CreateTaskDto, UpdateTaskDto } from './tasks.dto';
import { AccBy, Member, Policies } from 'src/common';
import { TasksService } from './tasks.service';
import { I18nService } from 'nestjs-i18n';
import { TasksGuard } from './tasks.guard';
import { GetMemberInterceptor } from 'src/common/interceptors';

@Controller('tasks')
@UseGuards(TasksGuard)
export class TasksController implements ITaskController {
  constructor(
    private readonly i18n: I18nService,
    private readonly service: TasksService,
  ) {}

  @Post('project/:projectId')
  @Policies('create', 'Task', { skepTarget: true })
  @UseInterceptors(GetMemberInterceptor)
  async create(
    @Body() data: CreateTaskDto,
    @Param('projectId') projectId: TTask['projectId'],
    @Member('id') creatorId: TTask['creatorId'],
  ): TDtoTask {
    const task = await this.service.create({ ...data, projectId, creatorId });

    return {
      messsage: this.i18n.t('task.success.create'),
      data: task,
    };
  }

  @Patch('project/:projectId/:taskId')
  @Policies('update', 'Task')
  async update(
    @Body() data: UpdateTaskDto,
    @Param('taskId') taskId: TTask['id'],
  ) {
    const task = await this.service.update(taskId, data);

    return {
      messsage: this.i18n.t('task.success.update'),
      data: task,
    };
  }

  @Delete('project/:projectId/:taskId')
  @Policies('delete', 'Task')
  async deleteById(@Param('taskId') taskId: TTask['id']): TDtoTask {
    const task = await this.service.deleteById(taskId);

    return {
      messsage: this.i18n.t('task.success.delete'),
      data: task,
    };
  }

  @Get('project/:projectId/:taskId')
  @Policies('read', 'Task', { accBy: true })
  async getById(
    @Param('taskId') taskId: TTask['id'],
    @AccBy() accBy: Prisma.TaskWhereInput,
  ): TDtoTask {
    const task = await this.service.getById(taskId, { repo: { where: accBy } });

    return {
      messsage: this.i18n.t('task.success.find'),
      data: task,
    };
  }

  @Get('project/:projectId')
  @Policies('read', 'Task', { accBy: true, skepTarget: true })
  async getByProjectId(
    @Param('projectId') projectId: TTask['projectId'],
    @AccBy() accBy: Prisma.TaskWhereInput,
  ): TDtoTasks {
    const tasks = await this.service.getByProjectId(projectId, {
      repo: { where: accBy },
    });

    return {
      messsage: this.i18n.t('task.success.find'),
      data: tasks,
    };
  }

  @Get('project/:projectId/member/:memberId')
  @Policies('read', 'Task', { accBy: true, skepTarget: true })
  async getByMemberId(
    @Param('memberId') memberId: TTask['assigneeId'],
    @AccBy() accBy: Prisma.TaskWhereInput,
  ): TDtoTasks {
    const tasks = await this.service.getByMemberId(memberId, {
      repo: { where: accBy },
    });

    return {
      messsage: this.i18n.t('task.success.find'),
      data: tasks,
    };
  }
}
