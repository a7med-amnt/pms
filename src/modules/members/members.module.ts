import { Module } from '@nestjs/common';
import { MemberRepo } from './members.repo';
import { MemberService } from './members.service';
import { MemberController } from './members.controller';
import { MemberRolesModule } from '../member-roles/member-roles.module';
import { MembersPolicy } from './members.policy';

@Module({
  imports: [MemberRolesModule],
  providers: [MemberRepo, MemberService, MembersPolicy],
  controllers: [MemberController],
  exports: [MemberService],
})
export class MemberModule {}
