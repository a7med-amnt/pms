import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import {
  IInviteStateService,
  TInviteState,
  TModelInviteStateOut,
} from './types';
import { PrismaService } from '../prisma/prisma.service';
import { I18nService } from 'nestjs-i18n';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';

@Injectable()
export class InviteStateRepo implements IInviteStateService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService,
  ) {}

  async getByValue(value: TInviteState['value']): TModelInviteStateOut {
    try {
      return await this.prisma.inviteState.findUniqueOrThrow({
        where: { value },
      });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        'P2025' === error.code
      ) {
        throw new NotFoundException(
          this.i18n.t('invite_state.error.not_found'),
        );
      }

      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getById(id: TInviteState['id']): TModelInviteStateOut {
    try {
      return await this.prisma.inviteState.findUniqueOrThrow({
        where: { id },
      });
    } catch (error) {
      if (
        error instanceof PrismaClientKnownRequestError &&
        'P2025' === error.code
      ) {
        throw new NotFoundException(
          this.i18n.t('invite_state.error.not_found'),
        );
      }

      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }
}
