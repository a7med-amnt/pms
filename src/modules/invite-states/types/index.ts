import { InviteState as TPrismaInviteState } from '@prisma/client';

// entities
export type TInviteState = TPrismaInviteState;

export type TModelInviteStateOut = Promise<TInviteState>;

// interfaces

export interface IInviteStateRepo {
  getByValue(value: TInviteState['value']): TModelInviteStateOut;
  getById(id: TInviteState['id']): TModelInviteStateOut;
}

export interface IInviteStateService {
  getByValue(value: TInviteState['value']): TModelInviteStateOut;
  getById(id: TInviteState['id']): TModelInviteStateOut;
}
