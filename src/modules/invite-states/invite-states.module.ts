import { Module } from '@nestjs/common';
import { InviteStatesService } from './invite-states.service';

@Module({
  providers: [InviteStatesService]
})
export class InviteStatesModule {}
