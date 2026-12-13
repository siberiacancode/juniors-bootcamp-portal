'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { cn } from '@/lib/utils';

const DocsLayout = ({ className, render, ...props }: useRender.ComponentProps<'main'>) =>
  useRender({
    defaultTagName: 'main',
    props: mergeProps<'main'>(
      {
        className: cn(
          'content-container my-8 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-7 px-5 lg:my-14 lg:px-10 xl:gap-x-14',
          'lg:has-[>[data-slot=docs-layout-sidebar]]:grid-cols-[260px_minmax(0,1fr)]',
          'lg:has-[>[data-slot=docs-layout-aside]]:grid-cols-[minmax(0,1fr)_300px]',
          'lg:has-[>[data-slot=docs-layout-sidebar]]:has-[>[data-slot=docs-layout-aside]]:grid-cols-[240px_minmax(0,1fr)_240px]',
          'xl:has-[>[data-slot=docs-layout-sidebar]]:has-[>[data-slot=docs-layout-aside]]:grid-cols-[260px_minmax(0,1fr)_300px]',
          className
        )
      },
      props
    ),
    render,
    state: { slot: 'docs-layout' }
  });

const DocsLayoutSidebar = ({ className, render, ...props }: useRender.ComponentProps<'aside'>) =>
  useRender({
    defaultTagName: 'aside',
    props: mergeProps<'aside'>(
      {
        className: cn(
          'sticky top-24 hidden h-fit max-h-[calc(100vh-7rem)] min-w-0 overflow-y-auto lg:block',
          className
        )
      },
      props
    ),
    render,
    state: { slot: 'docs-layout-sidebar' }
  });

const DocsLayoutContent = ({ className, render, ...props }: useRender.ComponentProps<'article'>) =>
  useRender({
    defaultTagName: 'article',
    props: mergeProps<'article'>(
      {
        className: cn('min-w-0 overflow-hidden lg:max-w-180', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-layout-content' }
  });

const DocsLayoutAside = ({ className, render, ...props }: useRender.ComponentProps<'aside'>) =>
  useRender({
    defaultTagName: 'aside',
    props: mergeProps<'aside'>(
      {
        className: cn('sticky top-24 hidden h-fit min-w-0 space-y-5.5 lg:-mt-3 lg:block', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-layout-aside' }
  });

const DocsLayoutMobileActions = ({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>) =>
  useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn('border-t border-border-soft pt-5 lg:hidden', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-layout-mobile-actions' }
  });

const DocsLayoutSettings = ({ className, render, ...props }: useRender.ComponentProps<'div'>) =>
  useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn(
          'has-[+nav]:border-b has-[+nav]:border-border-soft has-[+nav]:pb-5',
          className
        )
      },
      props
    ),
    render,
    state: { slot: 'docs-layout-settings' }
  });

const DocsLayoutActions = ({ className, render, ...props }: useRender.ComponentProps<'div'>) =>
  useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn('border-t border-border-soft pt-5.5', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-layout-actions' }
  });

export {
  DocsLayout,
  DocsLayoutActions,
  DocsLayoutAside,
  DocsLayoutContent,
  DocsLayoutMobileActions,
  DocsLayoutSettings,
  DocsLayoutSidebar
};
