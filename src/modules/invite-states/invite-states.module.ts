import { Module } from '@nestjs/common';
import { InviteStatesService } from './invite-states.service';
import { InviteStateRepo } from './invite-states.repo';

@Module({
  providers: [InviteStatesService, InviteStateRepo],
  exports: [InviteStatesService],
})
export class InviteStatesModule {}
