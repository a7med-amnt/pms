import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { UsersRepo } from './users.repo';
import { IUserService } from './types/interfaces';
import { User } from './types/entities';
import { I18nService } from 'nestjs-i18n';
import * as bcrypt from 'bcryptjs';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UsersService implements IUserService {
  constructor(
    private readonly repo: UsersRepo,
    private readonly i18n: I18nService,
    private readonly config: ConfigService,
  ) {}

  async create(data: Pick<User, 'email' | 'name' | 'password'>): Promise<User> {
    // check email if exsist
    try {
      await this.getByEmail(data.email);

      throw new ConflictException(this.i18n.t('user.email_exists'));
    } catch (error) {
      if (!(error instanceof NotFoundException)) {
        console.log(error);
        throw error;
      }
    }

    // hash password
    try {
      data.password = await bcrypt.hash(
        data.password,
        +this.config.get('BCRYPTJS_HASH_SALT'),
      );
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(
        this.i18n.t('common.server.error.hash_password'),
      );
    }

    // call repo
    return await this.repo.create(data);
  }

  async update(
    id: User['id'],
    data: Partial<
      Pick<User, 'email' | 'name'> & {
        newPassword: string;
        currentPassword: string;
      }
    >,
  ): Promise<User> {
    // check user if exists
    const user = await this.getById(id);
    const newDataToSave: Partial<Pick<User, 'email' | 'password' | 'name'>> =
      {};

    // email if exsist in request data & database
    if (data.email) {
      try {
        await this.getByEmail(data.email);

        throw new ConflictException(this.i18n.t('user.email_exists'));
      } catch (error) {
        if (!(error instanceof NotFoundException)) {
          console.log(error);
          throw error;
        }
        newDataToSave.email = data.email;
      }
    }

    // check currentPassword & newPassword if exists & create hashed password
    // check new password
    if (data.currentPassword && !data.newPassword)
      throw new ConflictException(
        this.i18n.t('user.both_password_required_but_found_just_new_password'),
      );

    // check current password
    if (!data.currentPassword && data.newPassword)
      throw new ConflictException(
        this.i18n.t(
          'user.both_password_required_but_found_just_current_password',
        ),
      );

    if (data.currentPassword && data.newPassword) {
      // compare currentPassword with userDataPassword
      try {
        await bcrypt.compare(user.password, data.currentPassword);
      } catch (error) {
        console.log(error);
        throw new BadRequestException(this.i18n.t('incorrect_password'));
      }

      // hash newPassword
      try {
        newDataToSave.password = await bcrypt.hash(
          data.newPassword,
          +this.config.get('BCRYPTJS_HASH_SALT'),
        );
      } catch (error) {
        console.log(error);
        throw new InternalServerErrorException(
          this.i18n.t('common.server.error.hash_password'),
        );
      }
    }

    // call repo
    return this.repo.update(id, newDataToSave);
  }

  async getById(id: User['id']): Promise<User> {
    // call repo
    return await this.repo.getById(id);
  }

  async getByEmail(email: User['email']): Promise<User> {
    // call repo
    return await this.repo.getByEmail(email);
  }

  async deleteById(id: User['id'], passowrd: User['password']): Promise<User> {
    // get user
    const user = await this.getById(id);

    // check password by compare
    try {
      await bcrypt.compare(passowrd, user.password);
    } catch (error) {
      console.log(error);
      throw new BadRequestException(this.i18n.t('user.incorrect_password'));
    }
    // call repo
    return await this.repo.deleteById(id);
  }
}
