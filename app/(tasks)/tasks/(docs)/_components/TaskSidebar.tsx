'use client';

import type { Node } from 'fumadocs-core/page-tree';

import { useParams } from 'next/navigation';
import { useIntl } from 'react-intl';

import { DocsLayoutSidebar, DocsSidebar, DocsTreeItems } from '@/components/docs';

import { TaskSwitcher } from './TaskSwitcher';

export interface TaskSidebarProps {
  tasks: { id: string; title: string; nodes: Node[] }[];
}

export const TaskSidebar = ({ tasks }: TaskSidebarProps) => {
  const intl = useIntl();
  const params = useParams<{ slug: string[] }>();
  const task = tasks.find(({ id }) => id === params.slug[0])!;

  return (
    <DocsLayoutSidebar>
      <DocsSidebar aria-label={intl.formatMessage({ id: 'label.navigation' })}>
        <TaskSwitcher id={task.id} title={task.title} />

        {!!task.nodes.length && <DocsTreeItems key={task.id} nodes={task.nodes} />}
      </DocsSidebar>
    </DocsLayoutSidebar>
  );
};
