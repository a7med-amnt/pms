import {
  InviteState,
  MemberRole,
  Invite as TPrismaInvite,
} from '@prisma/client';
import {
  CreateInviteDto,
  UpdateInviteApprovalDto,
  UpdateInviteDto,
} from '../invite.dto';
import { IResponse } from 'src/common';

// entities
export type TInvite = TPrismaInvite;
export type TInvites = TInvite[];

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
export type TModelInvites = Promise<TInvites>;
export type TDtoInvite = Promise<IResponse<TInvite>>;
export type TDtoInvites = Promise<IResponse<TInvites>>;

// interfaces
export interface IInviteRepo {
  create(data: TRepoCreateInviteIn): TModelInvite;
  getInvitesByUserId(userId: TInvite['inviteeId']): TModelInvites;
  getInvitesByProjectId(projectId: TInvite['projectId']): TModelInvites;
  deleteByInviteId(inviteId: TInvite['id']): TModelInvite;
  updateByInviteId(
    inviteId: TInvite['id'],
    data: TRepoUpdateInviteIn,
  ): TModelInvite;
  updateStateByInviteId(
    inviteId: TInvite['id'],
    data: TRepoUpdateInviteApprovalIn,
  ): TModelInvite;
}

export interface IInviteService {
  create(data: TServiceCreateInviteIn): TModelInvite;
  getInvitesByUserId(userId: TInvite['inviteeId']): TModelInvites;
  getInvitesByProjectId(projectId: TInvite['projectId']): TModelInvites;
  deleteByInviteId(inviteId: TInvite['id']): TModelInvite;
  updateByInviteId(
    inviteId: TInvite['id'],
    data: TServiceUpdateInviteIn,
  ): TModelInvite;
  updateStateByInviteId(
    inviteId: TInvite['id'],
    data: TServiceUpdateInviteApprovalIn,
  ): TModelInvite;
}

export interface IInviteController {
  create(
    data: CreateInviteDto,
    projectId: TInvite['projectId'],
    inviteeId: TInvite['inviteeId'],
  ): TDtoInvite;
  getInvitesByUserId(userId: TInvite['inviteeId']): TDtoInvites;
  getInvitesByProjectId(projectId: TInvite['projectId']): TDtoInvites;
  deleteByInviteId(inviteId: TInvite['id']): TDtoInvite;
  updateByInviteId(inviteId: TInvite['id'], data: UpdateInviteDto): TDtoInvite;
  updateStateByInviteId(
    inviteId: TInvite['id'],
    data: UpdateInviteApprovalDto,
  ): TDtoInvite;
}
