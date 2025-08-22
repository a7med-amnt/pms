import { Injectable } from '@nestjs/common';
import {
  IInviteStateService,
  TInviteState,
  TModelInviteStateOut,
} from './types';
import { InviteStateRepo } from './invite-states.repo';

@Injectable()
export class InviteStatesService implements IInviteStateService {
  constructor(private readonly repo: InviteStateRepo) {}

  async getByValue(value: TInviteState['value']): TModelInviteStateOut {
    return await this.repo.getByValue(value);
  }
  async getById(id: TInviteState['id']): TModelInviteStateOut {
    return await this.repo.getById(id);
  }
}
