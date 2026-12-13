import type { PropsWithChildren } from 'react';

import { DocsLayout } from '@/components/docs';
import { tasksSource } from '@/lib/source';

import { TASKS } from '../../tasks/_constants';
import { TaskSidebar } from './_components/TaskSidebar';
import { getTaskFolder } from './_helpers/getTaskFolder';

const TaskLayout = ({ children }: PropsWithChildren) => {
  const tasks = Object.keys(TASKS).flatMap((id) => {
    const page = tasksSource.getPage([id]);

    if (!page) return [];

    return [{ id, title: page.data.title, nodes: getTaskFolder(id)?.children ?? [] }];
  });

  return (
    <>
      <style>{':root { --width-default: 90rem; }'}</style>

      <DocsLayout>
        <TaskSidebar tasks={tasks} />
        {children}
      </DocsLayout>
    </>
  );
};

export default TaskLayout;
