import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { ITaskStateRepo, TModelTaskStateOut, TTaskState } from './types';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { I18nService } from 'nestjs-i18n';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TaskStatesRepo implements ITaskStateRepo {
  constructor(
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService,
  ) {}

  async getByValue(value: TTaskState['value']): TModelTaskStateOut {
    try {
      return await this.prisma.taskState.findUniqueOrThrow({
        where: { value },
      });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        'P2025' === error.code
      ) {
        throw new NotFoundException(this.i18n.t('task_state.error.not_found'));
      }

      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }
}
