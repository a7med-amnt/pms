import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { IUserRepo } from './types/interfaces';
import { User } from './types/entities';

@Injectable()
export class UsersRepo implements IUserRepo {
  constructor(private readonly prisma: PrismaService) {}
  async create(data: Pick<User, 'email' | 'name' | 'password'>): Promise<User> {
    return await this.prisma.user.create({ data });
  }

  async update(
    id: User['id'],
    data: Partial<Pick<User, 'email' | 'name' | 'password'>>,
  ): Promise<User> {
    return await this.prisma.user.update({ where: { id }, data });
  }
  async getById(id: User['id']): Promise<User> {
    return await this.prisma.user.findUniqueOrThrow({ where: { id } });
  }

  async getByEmail(email: User['email']): Promise<User> {
    return await this.prisma.user.findUniqueOrThrow({ where: { email } });
  }

  async deleteById(id: User['id']): Promise<User> {
    return await this.prisma.user.delete({ where: { id } });
  }
}
