'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { Typography } from '@/components/ui';
import { cn } from '@/lib/utils';

const DocsPageHeader = ({ className, render, ...props }: useRender.ComponentProps<'header'>) =>
  useRender({
    defaultTagName: 'header',
    props: mergeProps<'header'>(
      {
        className: cn('mb-10 space-y-4', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-page-header' }
  });

const DocsPageToolbar = ({ className, render, ...props }: useRender.ComponentProps<'div'>) =>
  useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn('flex items-start justify-between gap-4', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-page-toolbar' }
  });

const DocsPageTitle = ({ className, render, ...props }: useRender.ComponentProps<'h1'>) =>
  useRender({
    defaultTagName: 'h1',
    props: mergeProps<'h1'>(
      {
        className: cn('text-[32px] leading-tight sm:text-[36px]', className)
      },
      props
    ),
    render: render ?? <Typography as='h1' variant='title-lg' />,
    state: { slot: 'docs-page-title' }
  });

const DocsPageDescription = ({ className, render, ...props }: useRender.ComponentProps<'p'>) =>
  useRender({
    defaultTagName: 'p',
    props: mergeProps<'p'>(
      {
        className: cn('text-muted-fg', className)
      },
      props
    ),
    render: render ?? <Typography as='p' variant='body-md' />,
    state: { slot: 'docs-page-description' }
  });

const DocsPageContent = ({ className, render, ...props }: useRender.ComponentProps<'div'>) =>
  useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn('prose max-w-none min-w-0 dark:prose-invert', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-page-content' }
  });

export { DocsPageContent, DocsPageDescription, DocsPageHeader, DocsPageTitle, DocsPageToolbar };
