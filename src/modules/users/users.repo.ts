import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { IUserRepo } from './types/interfaces';
import { User } from './types/entities';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { I18nService } from 'nestjs-i18n';

@Injectable()
export class UsersRepo implements IUserRepo {
  constructor(
    private readonly prisma: PrismaService,
    private readonly i18n: I18nService,
  ) {}

  async create(
    data: Pick<User, 'email' | 'name' | 'password' | 'roleId'>,
  ): Promise<User> {
    try {
      return await this.prisma.user.create({ data });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async update(
    id: User['id'],
    data: Partial<Pick<User, 'email' | 'name' | 'password'>>,
  ): Promise<User> {
    try {
      return await this.prisma.user.update({ where: { id }, data });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getById(id: User['id']): Promise<User<true>> {
    try {
      return await this.prisma.user.findUniqueOrThrow({
        where: { id },
        include: { role: true },
      });
    } catch (error) {
      console.log(error);
      if (
        error instanceof PrismaClientKnownRequestError &&
        'P2025' == error.code
      ) {
        throw new NotFoundException(this.i18n.t('user.not_found'));
      }
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getByEmail(email: User['email']): Promise<User<true>> {
    try {
      return await this.prisma.user.findUniqueOrThrow({
        where: { email },
        include: { role: true },
      });
    } catch (error) {
      console.log(error);
      if (
        error instanceof PrismaClientKnownRequestError &&
        'P2025' == error.code
      ) {
        throw new NotFoundException(this.i18n.t('user.not_found'));
      }
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async deleteById(id: User['id']): Promise<User> {
    try {
      return await this.prisma.user.delete({ where: { id } });
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }

  async getMany(): Promise<Omit<User, 'password'>[]> {
    try {
      const users = await this.prisma.user.findMany({
        omit: { password: true },
      });
      return users;
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.database.error'),
      );
    }
  }
}
