import type { Route } from 'next';

import { findNeighbour } from 'fumadocs-core/page-tree';
import { AnchorProvider } from 'fumadocs-core/toc';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ChevronDownIcon,
  DatabaseIcon,
  ListIcon,
  MessageSquareIcon,
  PencilLineIcon,
  XIcon
} from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import type { TaskSettings as TaskSettingsValue } from '@/types';

import {
  DOCS_MDX_COMPONENTS,
  DocsArticleActions,
  DocsBreadcrumbs,
  DocsLayoutActions,
  DocsLayoutAside,
  DocsLayoutContent,
  DocsLayoutMobileActions,
  DocsLayoutSettings,
  DocsLink,
  DocsLinks,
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
  DocsPageContent,
  DocsPageDescription,
  DocsPageHeader,
  DocsPager,
  DocsPagerLabel,
  DocsPagerLink,
  DocsPagerTitle,
  DocsPageTitle,
  DocsPageToolbar,
  DocsSidebar,
  DocsToc,
  DocsTocItems,
  DocsTocList,
  DocsTocScrollToTop,
  DocsTocTitle,
  DocsTreeItems
} from '@/components/docs';
import { FigmaIcon } from '@/components/icons';
import { Typography } from '@/components/ui';
import { COOKIES, LINKS } from '@/constants';
import { IntlText } from '@/intl';
import { intl } from '@/intl/server';
import { tasksSource } from '@/lib/source';
import { getCookieValue } from '@/utils/server';

import { TASKS } from '../../_constants';
import { TaskSettings } from '../_components/TaskSettings';
import { TaskSwitcher } from '../_components/TaskSwitcher';
import { getTaskFolder } from '../_helpers/getTaskFolder';

interface TaskPageProps {
  params: Promise<{ slug: string[] }>;
}

export const generateStaticParams = () =>
  tasksSource.getPages().map((page) => ({ slug: page.slugs }));

export const generateMetadata = async ({ params }: TaskPageProps) => {
  const { slug } = await params;
  const page = tasksSource.getPage(slug);

  if (!page) return notFound();

  const { title, description } = page.data;
  const image = `/tasks/og/${slug.map(encodeURIComponent).join('/')}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: image, alt: title }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image]
    },
    alternates: {
      canonical: page.url
    }
  };
};

const TaskPage = async ({ params }: TaskPageProps) => {
  const { slug } = await params;
  const [taskSlug] = slug;

  const page = tasksSource.getPage(slug);
  const taskPage = tasksSource.getPage([taskSlug]);
  const tree = getTaskFolder(taskSlug);

  if (!page || !taskPage || !Object.hasOwn(TASKS, taskSlug)) notFound();

  const task = TASKS[taskSlug as keyof typeof TASKS];
  const { title, description, toc, body: MDX } = page.data;

  const taskTitle = taskPage.data.title;
  const contentPath = `/content/tasks/${page.path}`;
  const neighbours = findNeighbour(tasksSource.pageTree, page.url);

  const initialValue = await getCookieValue<TaskSettingsValue>(COOKIES.TASK_SETTINGS, {
    level: 'junior',
    api: 'rest'
  });

  const links = (
    <DocsLinks aria-label={intl.formatMessage({ id: 'label.docsLinks' })}>
      <DocsLink
        href={`${LINKS.CONTENT.SOURCE}/edit/main/public${contentPath}`}
        rel='noopener noreferrer'
        target='_blank'
      >
        <PencilLineIcon aria-hidden='true' />
        <IntlText path='button.editOnGitHub' />
      </DocsLink>

      <DocsLink
        href={`${LINKS.CONTENT.SOURCE}/issues/new`}
        rel='noopener noreferrer'
        target='_blank'
      >
        <MessageSquareIcon aria-hidden='true' />
        <IntlText path='button.feedback' />
      </DocsLink>

      <DocsLink href={task.design} rel='noopener noreferrer' target='_blank'>
        <FigmaIcon aria-hidden='true' />
        <IntlText path='button.openDesign' />
      </DocsLink>

      <DocsLink href={task.backend} rel='noopener noreferrer' target='_blank'>
        <DatabaseIcon aria-hidden='true' />
        <IntlText path='button.openApi' />
      </DocsLink>
    </DocsLinks>
  );

  return (
    <AnchorProvider single toc={toc}>
      <DocsMobileNavigation>
        <TaskSwitcher id={taskSlug} title={taskTitle} />

        <DocsMobileNavigationBar>
          <DocsMobileNavigationDialog disablePointerDismissal>
            <DocsMobileNavigationTrigger>
              <ListIcon aria-hidden='true' className='size-4 shrink-0' />

              <span className='truncate'>
                {taskTitle} · {title}
              </span>

              <ChevronDownIcon aria-hidden='true' className='ml-auto size-4 shrink-0' />
            </DocsMobileNavigationTrigger>

            <DocsMobileNavigationContent>
              <DocsMobileNavigationHeader>
                <DocsMobileNavigationTitle>
                  <IntlText path='label.navigation' />
                </DocsMobileNavigationTitle>

                <DocsMobileNavigationClose
                  aria-label={intl.formatMessage({
                    id: 'label.closeNavigation'
                  })}
                >
                  <XIcon aria-hidden='true' className='size-4.5' />
                </DocsMobileNavigationClose>
              </DocsMobileNavigationHeader>

              <DocsMobileNavigationBody>
                <DocsSidebar
                  aria-label={intl.formatMessage({
                    id: 'label.navigation'
                  })}
                >
                  {tree && <DocsTreeItems nodes={tree.children} />}
                </DocsSidebar>
              </DocsMobileNavigationBody>

              <DocsMobileNavigationFooter>
                <Typography
                  as='p'
                  className='mb-3 text-[12px] font-bold text-muted-fg uppercase'
                  variant='caption'
                >
                  <IntlText path='label.taskSettings' />
                </Typography>

                <TaskSettings initialValue={initialValue} />
              </DocsMobileNavigationFooter>
            </DocsMobileNavigationContent>
          </DocsMobileNavigationDialog>

          {!!toc.length && (
            <DocsToc
              aria-label={intl.formatMessage({
                id: 'label.tableOfContents'
              })}
            >
              <DocsTocTitle>
                <IntlText path='label.onThisPage' />
              </DocsTocTitle>

              <DocsTocList>
                <DocsTocItems items={toc} />
              </DocsTocList>

              <DocsTocScrollToTop>
                <IntlText path='button.scrollToTop' />
                <ArrowUpIcon aria-hidden='true' className='size-4' />
              </DocsTocScrollToTop>
            </DocsToc>
          )}
        </DocsMobileNavigationBar>
      </DocsMobileNavigation>

      <DocsLayoutContent>
        <DocsPageHeader>
          <DocsPageToolbar>
            <DocsBreadcrumbs
              items={[
                {
                  href: '/tasks',
                  title: <IntlText path='navigation.tasks' />
                },
                { href: taskPage.url, title: taskTitle },
                { title }
              ]}
            />

            <DocsArticleActions articleUrl={contentPath} />
          </DocsPageToolbar>

          <DocsPageTitle>{title}</DocsPageTitle>

          {description && <DocsPageDescription>{description}</DocsPageDescription>}
        </DocsPageHeader>

        <DocsPageContent>
          <MDX components={DOCS_MDX_COMPONENTS} />
        </DocsPageContent>

        {(neighbours.previous || neighbours.next) && (
          <DocsPager
            aria-label={intl.formatMessage({
              id: 'label.docsPager'
            })}
          >
            {neighbours.previous && (
              <DocsPagerLink
                direction='previous'
                render={<Link href={neighbours.previous.url as Route} />}
              >
                <DocsPagerLabel>
                  <ArrowLeftIcon aria-hidden='true' className='size-4' />
                  <IntlText path='button.previous' />
                </DocsPagerLabel>

                <DocsPagerTitle>{neighbours.previous.name}</DocsPagerTitle>
              </DocsPagerLink>
            )}

            {neighbours.next && (
              <DocsPagerLink direction='next' render={<Link href={neighbours.next.url as Route} />}>
                <DocsPagerLabel>
                  <IntlText path='button.next' />
                  <ArrowRightIcon aria-hidden='true' className='size-4' />
                </DocsPagerLabel>

                <DocsPagerTitle>{neighbours.next.name}</DocsPagerTitle>
              </DocsPagerLink>
            )}
          </DocsPager>
        )}
      </DocsLayoutContent>

      <DocsLayoutMobileActions>{links}</DocsLayoutMobileActions>

      <DocsLayoutAside>
        <DocsLayoutSettings>
          <TaskSettings initialValue={initialValue} />
        </DocsLayoutSettings>

        {!!toc.length && (
          <DocsToc
            aria-label={intl.formatMessage({
              id: 'label.tableOfContents'
            })}
          >
            <DocsTocTitle>
              <IntlText path='label.onThisPage' />
            </DocsTocTitle>

            <DocsTocList>
              <DocsTocItems items={toc} />
            </DocsTocList>
          </DocsToc>
        )}

        <DocsLayoutActions>{links}</DocsLayoutActions>
      </DocsLayoutAside>
    </AnchorProvider>
  );
};

export default TaskPage;
