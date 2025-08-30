import {
  InviteState,
  MemberRole,
  Prisma,
  Invite as TPrismaInvite,
} from '@prisma/client';
import {
  CreateInviteDto,
  UpdateInviteApprovalDto,
  UpdateInviteDto,
} from '../invite.dto';
import { IResponse } from 'src/common';
import { TInviteState } from 'src/modules/invite-states/types';

// entities
export type TInvite = TPrismaInvite;
export type TInviteWithState = TPrismaInvite & { inviteState: TInviteState };
export type TInvites = TInvite[];

export type TRepoOptions = { where: Prisma.InviteWhereInput };
export type TServiceOptions = { repo: TRepoOptions };

export type TRepoUpdateInviteIn = Pick<TInvite, 'roleId'>;
export type TRepoUpdateInviteApprovalIn = Pick<TInvite, 'inviteStateId'>;

export type TRepoCreateInviteIn = Pick<
  TInvite,
  'projectId' | 'inviteeId' | 'inviterId' | 'roleId' | 'inviteStateId'
>;

export type TServiceUpdateInviteIn = Pick<MemberRole, 'value'>;
export type TServiceUpdateInviteApprovalIn = Pick<InviteState, 'value'>;
export type TServiceCreateInviteIn = Pick<
  TInvite,
  'projectId' | 'inviteeId' | 'inviterId'
> & { roleValue: MemberRole['value'] };

export type TModelInvite = Promise<TInvite>;
export type TModelInviteWithState = Promise<TInviteWithState>;
export type TModelInvites = Promise<TInvites>;
export type TDtoInvite = Promise<IResponse<TInvite>>;
export type TDtoInviteWithState = Promise<IResponse<TInviteWithState>>;
export type TDtoInvites = Promise<IResponse<TInvites>>;

// interfaces
export interface IInviteRepo {
  create(data: TRepoCreateInviteIn): TModelInvite;
  getInvitesByUserId(
    userId: TInvite['inviteeId'],
    options: TRepoOptions,
  ): TModelInvites;
  getInvitesByProjectId(
    projectId: TInvite['projectId'],
    options: TRepoOptions,
  ): TModelInvites;
  deleteByInviteId(inviteId: TInvite['id']): TModelInvite;
  updateByInviteId(
    inviteId: TInvite['id'],
    data: TRepoUpdateInviteIn,
  ): TModelInvite;
  updateStateByInviteId(
    inviteId: TInvite['id'],
    data: TRepoUpdateInviteApprovalIn,
  ): TModelInvite;
  getInviteByIdWithState(
    inviteId: TInvite['id'],
    options: TRepoOptions,
  ): TModelInviteWithState;
}

export interface IInviteService {
  create(data: TServiceCreateInviteIn): TModelInvite;
  getInvitesByUserId(
    userId: TInvite['inviteeId'],
    options: TServiceOptions,
  ): TModelInvites;
  getInvitesByProjectId(
    projectId: TInvite['projectId'],
    options: TServiceOptions,
  ): TModelInvites;
  deleteByInviteId(inviteId: TInvite['id']): TModelInvite;
  updateByInviteId(
    inviteId: TInvite['id'],
    data: TServiceUpdateInviteIn,
  ): TModelInvite;
  updateStateByInviteId(
    inviteId: TInvite['id'],
    data: TServiceUpdateInviteApprovalIn,
  ): TModelInvite;
  getInviteByInviteIdWithState(
    inviteId: TInvite['id'],
    options?: TServiceOptions,
  ): TModelInviteWithState;
}

export interface IInviteController {
  create(
    data: CreateInviteDto,
    projectId: TInvite['projectId'],
    inviteeId: TInvite['inviteeId'],
    inviterId: TInvite['inviterId'],
  ): TDtoInvite;
  getInvitesByUserId(
    userId: TInvite['inviteeId'],
    accBy: Prisma.InviteWhereInput,
  ): TDtoInvites;
  getInvitesByProjectId(
    projectId: TInvite['projectId'],
    accBy: Prisma.InviteWhereInput,
  ): TDtoInvites;
  deleteByInviteId(inviteId: TInvite['id']): TDtoInvite;
  updateByInviteId(inviteId: TInvite['id'], data: UpdateInviteDto): TDtoInvite;
  updateStateByInviteId(
    inviteId: TInvite['id'],
    data: UpdateInviteApprovalDto,
  ): TDtoInvite;
  getInviteByInviteIdWithState(
    inviteId: TInvite['id'],
    accBy: Prisma.InviteWhereInput,
  ): TDtoInviteWithState;
}
