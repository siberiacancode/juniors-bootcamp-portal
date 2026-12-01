import { createPreconditions } from '@siberiacancode/autotest';

export const taskPreconditions = createPreconditions({
  openedTasksPage: { action: 'Открыть /tasks.' }
});
