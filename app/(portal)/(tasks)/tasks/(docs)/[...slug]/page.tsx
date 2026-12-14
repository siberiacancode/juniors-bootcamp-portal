import type { Route } from 'next';

import { findNeighbour } from 'fumadocs-core/page-tree';
import { AnchorProvider } from 'fumadocs-core/toc';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  DatabaseIcon,
  MessageSquareIcon,
  PencilLineIcon,
  TextAlignEndIcon,
  XIcon
} from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import type { TaskSettings as TaskSettingsValue } from '@/types';

import {
  DOCS_MDX_COMPONENTS,
  DocsArticleActions,
  DocsBreadcrumbs,
  DocsDesktopToc,
  DocsDesktopTocItems,
  DocsDesktopTocList,
  DocsDesktopTocTitle,
  DocsLayoutActions,
  DocsLayoutAside,
  DocsLayoutContent,
  DocsLayoutMobileActions,
  DocsLayoutSettings,
  DocsLink,
  DocsLinks,
  DocsMobileToc,
  DocsMobileTocBody,
  DocsMobileTocClose,
  DocsMobileTocContent,
  DocsMobileTocFooter,
  DocsMobileTocHeader,
  DocsMobileTocItems,
  DocsMobileTocList,
  DocsMobileTocTitle,
  DocsMobileTocTrigger,
  DocsPageContent,
  DocsPageDescription,
  DocsPageHeader,
  DocsPager,
  DocsPagerLabel,
  DocsPagerLink,
  DocsPagerTitle,
  DocsPageTitle,
  DocsPageToolbar
} from '@/components/docs';
import { FigmaIcon } from '@/components/icons';
import { COOKIES, LINKS } from '@/constants';
import { IntlText } from '@/intl';
import { intl } from '@/intl/server';
import { tasksSource } from '@/lib/source';
import { getCookieValue } from '@/utils/server';

import { TASKS } from '../../_constants';
import { TaskSettings } from '../_components/TaskSettings';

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

  if (!page || !taskPage || !Object.hasOwn(TASKS, taskSlug)) notFound();

  const taskSettings = await getCookieValue<TaskSettingsValue>(COOKIES.TASK_SETTINGS, {
    level: 'junior',
    api: 'rest'
  });

  const task = TASKS[taskSlug as keyof typeof TASKS];
  const { title, description, toc, body: MDX } = page.data;

  const taskTitle = taskPage.data.title;
  const contentPath = `/content/tasks/${page.path}`;
  const neighbours = findNeighbour(tasksSource.pageTree, page.url);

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
      {!!toc.length && (
        <DocsMobileToc>
          <DocsMobileTocTrigger aria-label={intl.formatMessage({ id: 'label.tableOfContents' })}>
            <TextAlignEndIcon aria-hidden className='size-4' />
            <ChevronDownIcon aria-hidden className='size-4 group-data-popup-open:rotate-180' />
          </DocsMobileTocTrigger>
          <DocsMobileTocContent>
            <DocsMobileTocHeader>
              <DocsMobileTocTitle>
                <IntlText path='label.onThisPage' />
              </DocsMobileTocTitle>
              <DocsMobileTocClose
                aria-label={intl.formatMessage({
                  id: 'label.closeNavigation'
                })}
              >
                <XIcon aria-hidden className='size-4.5' />
              </DocsMobileTocClose>
            </DocsMobileTocHeader>
            <DocsMobileTocBody
              aria-label={intl.formatMessage({
                id: 'label.tableOfContents'
              })}
            >
              <DocsMobileTocList>
                <DocsMobileTocItems items={toc} />
              </DocsMobileTocList>
            </DocsMobileTocBody>
            {(neighbours.previous || neighbours.next) && (
              <DocsMobileTocFooter>
                <DocsPager
                  aria-label={intl.formatMessage({ id: 'label.docsPager' })}
                  className='-mx-1 my-0 grid-cols-2 gap-2'
                >
                  {(['previous', 'next'] as const).map((direction) => {
                    const page = neighbours[direction];
                    if (!page) return null;
                    return (
                      <DocsPagerLink
                        key={direction}
                        className='min-h-15.5 gap-0.5 rounded-20 px-4 py-3 data-[direction=next]:col-start-2'
                        direction={direction}
                        render={<Link href={page.url as Route} />}
                      >
                        <DocsPagerLabel className='mb-0 gap-1 text-[12px]/4 font-semibold'>
                          {direction === 'previous' && (
                            <ChevronLeftIcon aria-hidden className='size-4' />
                          )}
                          <IntlText
                            path={direction === 'previous' ? 'button.goBack' : 'button.goNext'}
                          />
                          {direction === 'next' && (
                            <ChevronRightIcon aria-hidden className='size-4' />
                          )}
                        </DocsPagerLabel>
                        <DocsPagerTitle className='truncate text-[15px]/5'>
                          {page.name}
                        </DocsPagerTitle>
                      </DocsPagerLink>
                    );
                  })}
                </DocsPager>
              </DocsMobileTocFooter>
            )}
          </DocsMobileTocContent>
        </DocsMobileToc>
      )}
      <DocsLayoutContent className='max-lg:col-span-full max-lg:-mx-5 max-lg:border-t max-lg:border-border-soft max-lg:px-5 max-lg:pt-5'>
        <DocsPageHeader>
          <DocsPageToolbar className='hidden lg:flex'>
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

          <DocsPageTitle id='page-title'>{title}</DocsPageTitle>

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

      <DocsLayoutMobileActions className='col-span-full mt-4 space-y-4'>
        <DocsArticleActions articleUrl={contentPath} className='justify-end' />
        {links}
      </DocsLayoutMobileActions>

      <DocsLayoutAside>
        <DocsLayoutSettings>
          <TaskSettings initialValue={taskSettings} />
        </DocsLayoutSettings>

        {!!toc.length && (
          <DocsDesktopToc
            aria-label={intl.formatMessage({
              id: 'label.tableOfContents'
            })}
          >
            <DocsDesktopTocTitle>
              <IntlText path='label.onThisPage' />
            </DocsDesktopTocTitle>

            <DocsDesktopTocList>
              <DocsDesktopTocItems items={toc} />
            </DocsDesktopTocList>
          </DocsDesktopToc>
        )}

        <DocsLayoutActions>{links}</DocsLayoutActions>
      </DocsLayoutAside>
    </AnchorProvider>
  );
};

export default TaskPage;
