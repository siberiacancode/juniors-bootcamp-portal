'use client';

import { Collapsible } from '@base-ui/react/collapsible';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { cn } from '@/lib/utils';

const DocsSidebar = ({ className, render, ...props }: useRender.ComponentProps<'nav'>) =>
  useRender({
    defaultTagName: 'nav',
    props: mergeProps<'nav'>(
      {
        className: cn('flex flex-col gap-6', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-sidebar' }
  });

const DocsSidebarHeader = ({ className, render, ...props }: useRender.ComponentProps<'div'>) =>
  useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn(
          'flex items-center gap-3 rounded-24 bg-secondary p-3 lg:bg-transparent lg:p-0',
          className
        )
      },
      props
    ),
    render,
    state: { slot: 'docs-sidebar-header' }
  });

const DocsSidebarIcon = ({ className, render, ...props }: useRender.ComponentProps<'span'>) =>
  useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className: cn(
          'flex size-12 shrink-0 items-center justify-center rounded-16 bg-muted text-[26px]',
          className
        )
      },
      props
    ),
    render,
    state: { slot: 'docs-sidebar-icon' }
  });

const DocsSidebarTitle = ({ className, render, ...props }: useRender.ComponentProps<'p'>) =>
  useRender({
    defaultTagName: 'p',
    props: mergeProps<'p'>(
      {
        className: cn('text-[16px]/6 font-bold', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-sidebar-title' }
  });

const DocsSidebarDescription = ({ className, render, ...props }: useRender.ComponentProps<'p'>) =>
  useRender({
    defaultTagName: 'p',
    props: mergeProps<'p'>(
      {
        className: cn('truncate text-[13px]/5 text-muted-fg', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-sidebar-description' }
  });

const DocsSidebarList = ({ className, render, ...props }: useRender.ComponentProps<'ul'>) =>
  useRender({
    defaultTagName: 'ul',
    props: mergeProps<'ul'>(
      {
        className: cn('flex flex-col gap-1', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-sidebar-list' }
  });

const DocsSidebarItem = ({ className, render, ...props }: useRender.ComponentProps<'li'>) =>
  useRender({
    defaultTagName: 'li',
    props: mergeProps<'li'>(
      {
        className: cn(className)
      },
      props
    ),
    render,
    state: { slot: 'docs-sidebar-item' }
  });

const DocsSidebarLink = ({ className, render, ...props }: useRender.ComponentProps<'a'>) =>
  useRender({
    defaultTagName: 'a',
    props: mergeProps<'a'>(
      {
        className: cn(
          'block rounded-12 px-3 py-2 text-[14px]/5 font-normal transition-colors outline-none',
          'hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring',
          'aria-[current=page]:bg-muted aria-[current=page]:font-bold',
          'aria-[current=location]:bg-muted aria-[current=location]:font-bold',
          className
        )
      },
      props
    ),
    render,
    state: { slot: 'docs-sidebar-link' }
  });

const DocsSidebarFolder = (props: Collapsible.Root.Props) => (
  <Collapsible.Root data-slot='docs-sidebar-folder' {...props} />
);

const DocsSidebarFolderTrigger = ({ className, ...props }: Collapsible.Trigger.Props) => (
  <Collapsible.Trigger
    className={cn(
      'group/folder flex w-full items-center gap-2 rounded-12 px-3 py-2 text-left text-[14px]/5 font-bold transition-colors outline-none',
      'hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring',
      className
    )}
    data-slot='docs-sidebar-folder-trigger'
    {...props}
  />
);

const DocsSidebarFolderContent = ({ className, ...props }: Collapsible.Panel.Props) => (
  <Collapsible.Panel
    className={cn('pl-3', className)}
    data-slot='docs-sidebar-folder-content'
    {...props}
  />
);

const DocsSidebarLabel = ({ className, render, ...props }: useRender.ComponentProps<'span'>) =>
  useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className: cn('block pt-4 text-[13px]/5 font-bold text-muted-fg', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-sidebar-label' }
  });

export {
  DocsSidebar,
  DocsSidebarDescription,
  DocsSidebarFolder,
  DocsSidebarFolderContent,
  DocsSidebarFolderTrigger,
  DocsSidebarHeader,
  DocsSidebarIcon,
  DocsSidebarItem,
  DocsSidebarLabel,
  DocsSidebarLink,
  DocsSidebarList,
  DocsSidebarTitle
};
