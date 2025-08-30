import { PrismaClient } from '@prisma/client';
import { INVITE_STATES } from '../../invite-states/constants';
import { TASK_STATE } from '../../task-states/constants';
import { MEMBER_ROLE } from '../../member-roles/constants';
import { USER_ROLE } from '../../user-roles/constants';

async function main(): Promise<void> {
  const db = new PrismaClient();

  try {
    await db.$connect();
    // insert invite states
    await db.inviteState.createMany({
      data: [
        { name: 'wait', value: INVITE_STATES.STATE.VALUES.V0 },
        { name: 'accept', value: INVITE_STATES.STATE.VALUES.V1 },
        { name: 'reject', value: INVITE_STATES.STATE.VALUES.V2 },
      ],
      skipDuplicates: true,
    });

    // insert task states
    await db.taskState.createMany({
      data: [
        { name: 'wait', value: TASK_STATE.STATE.VALUES.V0 },
        { name: 'progress', value: TASK_STATE.STATE.VALUES.V1 },
        { name: 'done', value: TASK_STATE.STATE.VALUES.V2 },
      ],
      skipDuplicates: true,
    });
    // insert member roles
    await db.memberRole.createMany({
      data: [
        { name: 'manager', value: MEMBER_ROLE.ROLE.VALUES.R0 },
        { name: 'editor', value: MEMBER_ROLE.ROLE.VALUES.R1 },
      ],
      skipDuplicates: true,
    });
    // insert user roles
    await db.userRole.createMany({
      data: [
        { name: 'root', value: USER_ROLE.ROLE.VALUES.R0 },
        { name: 'user', value: USER_ROLE.ROLE.VALUES.R1 },
      ],
      skipDuplicates: true,
    });
    await db.$disconnect();
  } catch (error) {
    console.log(error);
  }
}

main();
