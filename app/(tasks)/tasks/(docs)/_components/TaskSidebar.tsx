'use client';

import type { Node } from 'fumadocs-core/page-tree';

import { useDisclosure } from '@siberiacancode/reactuse';
import { findPath } from 'fumadocs-core/page-tree';
import { TextAlignStartIcon, XIcon } from 'lucide-react';
import { useParams, usePathname } from 'next/navigation';
import { useIntl } from 'react-intl';

import type { TaskSettings as TaskSettingsValue } from '@/types';

import {
  DocsLayoutSidebar,
  DocsMobileNavigation,
  DocsMobileNavigationBar,
  DocsMobileNavigationBody,
  DocsMobileNavigationClose,
  DocsMobileNavigationContent,
  DocsMobileNavigationDialog,
  DocsMobileNavigationFooter,
  DocsMobileNavigationHeader,
  DocsMobileNavigationTitle,
  DocsMobileNavigationTrigger,
  DocsSidebar,
  DocsTreeItems
} from '@/components/docs';
import { Typography } from '@/components/ui';
import { IntlText } from '@/intl';

import { TaskSettings } from './TaskSettings';
import { TaskSwitcher } from './TaskSwitcher';

interface TaskSidebarProps {
  settings: TaskSettingsValue;
  tasks: { id: string; title: string; nodes: Node[] }[];
}

export const TaskSidebar = ({ tasks, settings }: TaskSidebarProps) => {
  const intl = useIntl();
  const params = useParams<{ slug: string[] }>();
  const pathname = usePathname();
  const navigation = useDisclosure();

  const task = tasks.find(({ id }) => id === params.slug[0])!;
  const path = findPath(task.nodes, (node) => node.type === 'page' && node.url === pathname);
  const section = path?.at(-2);
  const current = path?.at(-1);

  const sidebar = (
    <DocsSidebar aria-label={intl.formatMessage({ id: 'label.navigation' })}>
      {!!task.nodes.length && (
        <DocsTreeItems key={task.id} nodes={task.nodes} onNavigate={navigation.close} />
      )}
    </DocsSidebar>
  );

  return (
    <>
      <DocsLayoutSidebar className='hidden space-y-6 lg:block'>
        <TaskSwitcher id={task.id} title={task.title} />
        {sidebar}
      </DocsLayoutSidebar>
      <DocsMobileNavigation className='contents space-y-0 lg:hidden'>
        <TaskSwitcher className='col-span-full -mx-1 w-auto' id={task.id} title={task.title} />
        <DocsMobileNavigationBar className='-mx-1 min-w-0'>
          <DocsMobileNavigationDialog open={navigation.opened} onOpenChange={navigation.toggle}>
            <DocsMobileNavigationTrigger>
              <TextAlignStartIcon aria-hidden className='size-4 shrink-0' />
              <span className='truncate'>
                {section && section.name !== current?.name && <>{section.name} · </>}
                {current?.name ?? task.title}
              </span>
            </DocsMobileNavigationTrigger>
            <DocsMobileNavigationContent>
              <DocsMobileNavigationHeader className='h-16'>
                <DocsMobileNavigationTitle>
                  <IntlText path='label.navigation' />
                </DocsMobileNavigationTitle>
                <DocsMobileNavigationClose
                  aria-label={intl.formatMessage({ id: 'label.closeNavigation' })}
                >
                  <XIcon aria-hidden className='size-4.5' />
                </DocsMobileNavigationClose>
              </DocsMobileNavigationHeader>
              <DocsMobileNavigationBody>{sidebar}</DocsMobileNavigationBody>
              <DocsMobileNavigationFooter className='pb-6'>
                <Typography
                  as='p'
                  className='mb-3 text-[12px] font-bold text-muted-fg uppercase'
                  variant='caption'
                >
                  <IntlText path='label.taskSettings' />
                </Typography>
                <TaskSettings initialValue={settings} />
              </DocsMobileNavigationFooter>
            </DocsMobileNavigationContent>
          </DocsMobileNavigationDialog>
        </DocsMobileNavigationBar>
      </DocsMobileNavigation>
    </>
  );
};
