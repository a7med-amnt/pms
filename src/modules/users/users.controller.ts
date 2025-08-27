import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { IUserController } from './types/interfaces';
import { User, ResponseUserDto } from './types/entities';
import { DeleteUserDto, UpdateUserDto } from './users.dto';

@Controller('users')
export class UsersController implements IUserController {
  constructor(private readonly users: UsersService) {}

  @Patch(':id')
  async update(
    @Param('id', ParseUUIDPipe) id: User['id'],
    @Body()
    data: UpdateUserDto,
  ): ResponseUserDto {
    const user = await this.users.update(id, data);
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updateAt: user.updateAt,
    };
  }

  @Get(':id')
  async getById(@Param('id', ParseUUIDPipe) id: User['id']): ResponseUserDto {
    const user = await this.users.getById(id);
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updateAt: user.updateAt,
    };
  }

  @Delete(':id')
  async deleteById(
    @Param('id', ParseUUIDPipe) id: User['id'],
    @Body() data: DeleteUserDto,
  ): ResponseUserDto {
    const user = await this.users.deleteById(id, data.password);

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updateAt: user.updateAt,
    };
  }

  @Get()
  async getMany(): Promise<Omit<User, 'password'>[]> {
    return await this.users.getMany();
  }
}
