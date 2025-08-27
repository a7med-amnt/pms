import { TASK_STATE } from 'src/modules/task-states/constants';

export const TASK = {
  NAME: {
    MIN_LENGTH: 2,
    MAX_LENGTH: 50,
  },
  DESCRIPTION: {
    MIN_LENGTH: 2,
    MAX_LENGTH: 200,
  },
  STATE: TASK_STATE.STATE,
} as const;
