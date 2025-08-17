import { Module } from '@nestjs/common';
import { UserRolesService } from './user-roles.service';
import { UserRolesController } from './user-roles.controller';
import { UserRolesRepo } from './user-roles.repo';

@Module({
  providers: [UserRolesService, UserRolesRepo],
  controllers: [UserRolesController],
  exports: [UserRolesService],
})
export class UserRolesModule {}
