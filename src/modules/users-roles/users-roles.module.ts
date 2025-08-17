import { Module } from '@nestjs/common';
import { UsersRolesService } from './users-roles.service';
import { UsersRolesController } from './users-roles.controller';

@Module({
  providers: [UsersRolesService],
  controllers: [UsersRolesController]
})
export class UsersRolesModule {}
