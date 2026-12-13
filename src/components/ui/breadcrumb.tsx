'use client';

import type { ComponentProps } from 'react';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { ChevronRightIcon, MoreHorizontalIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

const Breadcrumb = ({ className, ...props }: ComponentProps<'nav'>) => (
  <nav aria-label='Хлебные крошки' className={cn(className)} data-slot='breadcrumb' {...props} />
);

const BreadcrumbList = ({ className, ...props }: ComponentProps<'ol'>) => (
  <ol
    className={cn('flex flex-wrap items-center gap-2 text-[14px] text-muted-fg', className)}
    data-slot='breadcrumb-list'
    {...props}
  />
);

const BreadcrumbItem = ({ className, ...props }: ComponentProps<'li'>) => (
  <li
    className={cn('inline-flex items-center gap-2', className)}
    data-slot='breadcrumb-item'
    {...props}
  />
);

const BreadcrumbLink = ({ className, render, ...props }: useRender.ComponentProps<'a'>) =>
  useRender({
    defaultTagName: 'a',
    props: mergeProps<'a'>(
      {
        className: cn('transition-colors hover:text-foreground focus-visible:underline', className)
      },
      props
    ),
    render,
    state: { slot: 'breadcrumb-link' }
  });

const BreadcrumbPage = ({ className, ...props }: ComponentProps<'span'>) => (
  <span
    aria-current='page'
    className={cn('text-foreground', className)}
    data-slot='breadcrumb-page'
    {...props}
  />
);

const BreadcrumbSeparator = ({ children, className, ...props }: ComponentProps<'li'>) => (
  <li
    aria-hidden='true'
    className={cn('[&>svg]:size-3.5', className)}
    data-slot='breadcrumb-separator'
    role='presentation'
    {...props}
  >
    {children ?? <ChevronRightIcon />}
  </li>
);

const BreadcrumbEllipsis = ({ className, ...props }: ComponentProps<'span'>) => (
  <span
    aria-hidden='true'
    className={cn('flex size-5 items-center justify-center [&>svg]:size-4', className)}
    data-slot='breadcrumb-ellipsis'
    role='presentation'
    {...props}
  >
    <MoreHorizontalIcon />
    <span className='sr-only'>Другие разделы</span>
  </span>
);

export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
};
