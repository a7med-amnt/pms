import {
  Invite,
  InviteState,
  Member,
  MemberRole,
  Prisma,
  Project,
  Task,
  TaskState,
  User,
} from '@prisma/client';
import { PureAbility } from '@casl/ability';
import { PrismaQuery, Subjects } from '@casl/prisma';
import { TAuthzUser } from 'src/common';

export type TActions = 'read' | 'update' | 'create' | 'delete' | 'manage';
export type TModelsNames = Prisma.ModelName;
export type TModels = {
  User: User;
  Projcet: Project;
  Member: Member;
  Task: Task;
  Invite: Invite;
  MemberRole: MemberRole;
  TaskState: TaskState;
  InviteState: InviteState;
};
export type TAppSubjects = Subjects<TModels> | 'all';

export type TAppAbility = PureAbility<[TActions, TAppSubjects], PrismaQuery>;

export interface IPoliciesService {
  defineAbilityFor(user: TAuthzUser): TAppAbility;
}
