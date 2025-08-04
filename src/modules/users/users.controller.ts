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
import { UpdateUserDto } from './users.dto';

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
  async getById(@Param(ParseUUIDPipe) id: User['id']): ResponseUserDto {
    const user = await this.users.getById(id);
    if (user)
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        updateAt: user.updateAt,
      };
    else return null;
  }

  @Delete(':id')
  async deleteById(id: User['id']): ResponseUserDto {
    return await this.users.deleteById(id);
  }
}
