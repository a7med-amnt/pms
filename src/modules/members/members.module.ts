import { Module } from '@nestjs/common';
import { MemberRepo } from './members.repo';
import { MemberService } from './members.service';
import { MemberController } from './members.controller';
import { MemberRolesModule } from '../member-roles/member-roles.module';

@Module({
  imports: [MemberRolesModule],
  providers: [MemberRepo, MemberService],
  controllers: [MemberController],
})
export class MemberModule {}
