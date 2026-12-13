'use client';

import type { ComponentProps } from 'react';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui';
import { cn } from '@/lib/utils';

const DocsMobileNavigation = ({ className, render, ...props }: useRender.ComponentProps<'div'>) =>
  useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn('min-w-0 space-y-3 lg:hidden', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-mobile-navigation' }
  });

const DocsMobileNavigationBar = ({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>) =>
  useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn('flex items-start gap-2', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-mobile-navigation-bar' }
  });

const DocsMobileNavigationDialog = Dialog;

const DocsMobileNavigationTrigger = ({
  className,
  ...props
}: ComponentProps<typeof DialogTrigger>) => (
  <DialogTrigger
    className={cn(
      'flex min-h-10 min-w-0 flex-1 items-center gap-2 rounded-full bg-secondary px-4 text-left text-[14px]/5 font-bold',
      className
    )}
    data-slot='docs-mobile-navigation-trigger'
    {...props}
  />
);

const DocsMobileNavigationContent = ({
  className,
  ...props
}: ComponentProps<typeof DialogContent>) => (
  <DialogContent
    className={cn(
      'inset-0 top-0 left-0 flex h-dvh max-w-none translate-0 flex-col gap-0 overflow-hidden rounded-none border-0 p-0 ring-0 sm:max-w-none',
      className
    )}
    aria-describedby={undefined}
    data-slot='docs-mobile-navigation-content'
    showCloseButton={false}
    {...props}
  />
);

const DocsMobileNavigationHeader = ({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>) =>
  useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn(
          'flex h-18 shrink-0 items-center justify-between border-b border-border-soft px-5',
          className
        )
      },
      props
    ),
    render,
    state: { slot: 'docs-mobile-navigation-header' }
  });

const DocsMobileNavigationTitle = ({ className, ...props }: ComponentProps<typeof DialogTitle>) => (
  <DialogTitle
    className={cn('text-[16px]/6 font-bold', className)}
    data-slot='docs-mobile-navigation-title'
    {...props}
  />
);

const DocsMobileNavigationClose = ({ className, ...props }: ComponentProps<typeof DialogClose>) => (
  <DialogClose
    className={cn(
      'flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring',
      className
    )}
    data-slot='docs-mobile-navigation-close'
    {...props}
  />
);

const DocsMobileNavigationBody = ({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>) =>
  useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn('min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-mobile-navigation-body' }
  });

const DocsMobileNavigationFooter = ({
  className,
  render,
  ...props
}: useRender.ComponentProps<'div'>) =>
  useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      {
        className: cn('shrink-0 border-t border-border-soft bg-background px-5 py-4', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-mobile-navigation-footer' }
  });

export {
  DocsMobileNavigation,
  DocsMobileNavigationBar,
  DocsMobileNavigationBody,
  DocsMobileNavigationClose,
  DocsMobileNavigationContent,
  DocsMobileNavigationDialog,
  DocsMobileNavigationFooter,
  DocsMobileNavigationHeader,
  DocsMobileNavigationTitle,
  DocsMobileNavigationTrigger
};
