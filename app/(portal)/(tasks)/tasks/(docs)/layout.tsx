import type { PropsWithChildren } from 'react';

import type { TaskSettings } from '@/types';

import { DocsLayout } from '@/components/docs';
import { COOKIES } from '@/constants';
import { tasksSource } from '@/lib/source';
import { getCookieValue } from '@/utils/server';

import { TASKS } from '../../tasks/_constants';
import { TaskSidebar } from './_components/TaskSidebar';
import { getTaskFolder } from './_helpers/getTaskFolder';

const TaskLayout = async ({ children }: PropsWithChildren) => {
  const taskSettings = await getCookieValue<TaskSettings>(COOKIES.TASK_SETTINGS, {
    level: 'junior',
    api: 'rest'
  });

  const tasks = Object.keys(TASKS).flatMap((id) => {
    const page = tasksSource.getPage([id]);

    if (!page) return [];

    return [{ id, title: page.data.title, nodes: getTaskFolder(id)?.children ?? [] }];
  });

  return (
    <>
      <style>{':root { --width-default: 90rem; }'}</style>

      <DocsLayout className='max-lg:mt-3 max-lg:grid-cols-[minmax(0,1fr)_auto] max-lg:gap-x-0 max-lg:gap-y-2.5'>
        <TaskSidebar settings={taskSettings} tasks={tasks} />
        {children}
      </DocsLayout>
    </>
  );
};

export default TaskLayout;
