import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersRepo } from './users.repo';
import { IUserService } from './types/interfaces';
import { User } from './types/entities';
import { I18nService } from 'nestjs-i18n';
import * as bcrypt from 'bcryptjs';
import { ConfigService } from '@nestjs/config';
import { UserRolesService } from '../user-roles/user-roles.service';
import { USER } from './constants';

@Injectable()
export class UsersService implements IUserService {
  constructor(
    private readonly repo: UsersRepo,
    private readonly i18n: I18nService,
    private readonly config: ConfigService,
    private readonly userRolesService: UserRolesService,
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

    const role = await this.userRolesService.getByRole(USER.ROLE.VALUES.USER);

    // call repo
    return await this.repo.create({ ...data, roleId: role.id });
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

    // check if contain name
    if (data.name) newDataToSave.name = data.name;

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
      const isIncorrect = !(await bcrypt.compare(
        data.currentPassword,
        user.password,
      ));
      if (isIncorrect)
        throw new UnauthorizedException(this.i18n.t('user.incorrect_password'));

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

  async getById(id: User['id']): Promise<User<true>> {
    // call repo
    return await this.repo.getById(id);
  }

  async getByEmail(email: User['email']): Promise<User<true>> {
    // call repo
    return await this.repo.getByEmail(email);
  }

  async deleteById(id: User['id'], password: User['password']): Promise<User> {
    // get user
    const user = await this.getById(id);

    // check password by compare
    const isIncorrect = !(await bcrypt.compare(password, user.password));
    if (isIncorrect)
      throw new UnauthorizedException(this.i18n.t('user.incorrect_password'));

    // call repo
    return await this.repo.deleteById(id);
  }

  async getMany(): Promise<Omit<User, 'password'>[]> {
    return await this.repo.getMany();
  }
}
