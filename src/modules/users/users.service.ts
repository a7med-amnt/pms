import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { UsersRepo } from './users.repo';
import { IUserService } from './types/interfaces';
import { User } from './types/entities';

@Injectable()
export class UsersService implements IUserService {
  constructor(private readonly repo: UsersRepo) {}

  async create(data: Pick<User, 'email' | 'name' | 'password'>): Promise<User> {
    // check user if exsist
    try {
      await this.getByEmail(data.email);
      // @to-do translation
      throw new ConflictException('email already exsist');
    } catch (error) {
      if (!(error instanceof NotFoundException)) {
        console.log(error);
        throw error;
      }
    }

    // @to-do hash password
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
    // get user
    const user = await this.getById(id);
    // check if exsist. @to-do add translation
    if (!user) throw new NotFoundException('user not found');
    // check policies @to-do
    // email if exsist in request data & database
    if (data.email) {
      const isEmailAlreadyExsist = await this.getByEmail(data.email);
      // @to-do add translation
      if (isEmailAlreadyExsist) throw new ConflictException();
    }
    // check currentPassword & newPassword if exsist & create hashed password
    if (
      (data.currentPassword && !data.newPassword) ||
      (!data.currentPassword && data.newPassword)
    )
      // @to-do add translation
      throw new ConflictException();

    if (data.currentPassword && data.newPassword) {
      // @to-do compare currentPassword with userDataPassword
      // hash newPassword
    }

    // call repo
    return this.repo.update(id, {
      name: data.name || undefined,
      email: data.email || undefined,
      password: data.newPassword || undefined,
    });
  }

  async getById(id: User['id']): Promise<User> {
    // call repo
    try {
      return await this.repo.getById(id);
    } catch (error) {
      console.log(error);
      throw new NotFoundException('user not found');
    }
  }
  async getByEmail(email: User['email']): Promise<User> {
    // call repo
    try {
      return await this.repo.getByEmail(email);
    } catch (error) {
      console.log(error);
      throw new NotFoundException('user not found');
    }
  }
  async deleteById(id: User['id']): Promise<User> {
    // call repo
    return await this.repo.deleteById(id);
  }
}
