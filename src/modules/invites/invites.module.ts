import { Module } from '@nestjs/common';
import { InvitesService } from './invites.service';
import { InvitesController } from './invites.controller';
import { InvitesRepo } from './invites.repo';
import { InviteStatesModule } from '../invite-states/invite-states.module';
import { MemberRolesModule } from '../member-roles/member-roles.module';
import { InvitePolicy } from './invites.policy';
import { MemberModule } from '../members/members.module';

@Module({
  imports: [InviteStatesModule, MemberRolesModule, MemberModule],
  providers: [InvitesService, InvitesRepo, InvitePolicy],
  controllers: [InvitesController],
})
export class InvitesModule {}
