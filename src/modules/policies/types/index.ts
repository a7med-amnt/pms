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

export type TMembersAndRole = Member & { role?: MemberRole };
export type TAuthzUser = {
  id: string;
  role: string;
  currentMembership?: {
    id: string;
    role: 'MANAGER' | 'EDITOR';
    projectId: string;
  };
};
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

export type AppAbility = PureAbility<[TActions, TAppSubjects], PrismaQuery>;

export interface IPoliciesService {
  defineAbilityFor(user: TAuthzUser): AppAbility;
}
