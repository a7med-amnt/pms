import { Module } from '@nestjs/common';
import { MemberRolesRepo } from './member-roles.repo';
import { MemberRolesService } from './member-roles.service';
import { MemberRoleController } from './member-roles.controller';

@Module({
  providers: [MemberRolesRepo, MemberRolesService],
  controllers: [MemberRoleController],
  exports: [MemberRolesService],
})
export class MemberRolesModule {}
