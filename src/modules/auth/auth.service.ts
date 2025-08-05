import { BadRequestException, Injectable } from '@nestjs/common';
import { IAuthService } from './types/interfaces';
import { User } from '../users/types/entities';
import { UsersService } from '../users/users.service';
import { I18nService } from 'nestjs-i18n';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService implements IAuthService {
  constructor(
    private readonly users: UsersService,
    private readonly i18n: I18nService,
    private readonly jwt: JwtService,
  ) {}

  async signup(data: Pick<User, 'email' | 'name' | 'password'>): Promise<void> {
    await this.users.create(data);
  }
  async signin(data: Pick<User, 'email' | 'password'>): Promise<string> {
    // check & get user
    const user = await this.users.getByEmail(data.email);

    // compare password
    try {
      await bcrypt.compare(data.password, user.password);
    } catch (error) {
      console.log(error);
      throw new BadRequestException(this.i18n.t('user.incorrect_password'));
    }

    return this.jwt.sign({ id: user.id });
  }
}
