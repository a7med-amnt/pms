import { Member, MemberRole } from '@prisma/client';
import { PureAbility } from '@casl/ability';
import { PrismaQuery, Subjects } from '@casl/prisma';

export type MembersAndRole = Member & { role?: MemberRole };
export type AuthzUser = {
  id: string;
  currentMembership: { role: 'MANAGER' | 'EDITOR' };
};
export type TActions = 'read' | 'update' | 'create' | 'delete';
export type TAppSubjects = Subjects<{ Member: Member }>;

export type AppAbility = PureAbility<[TActions, TAppSubjects], PrismaQuery>;

export interface IPoliciesService {
  createRuleFor(user: AuthzUser): AppAbility;
}
