'use client';

import type { ComponentProps } from 'react';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { cn } from '@/lib/utils';

const DocsLinks = ({ className, ...props }: ComponentProps<'nav'>) => (
  <nav className={cn('flex flex-col gap-2.5', className)} data-slot='docs-links' {...props} />
);

const DocsLink = ({ className, render, ...props }: useRender.ComponentProps<'a'>) =>
  useRender({
    defaultTagName: 'a',
    props: mergeProps<'a'>(
      {
        className: cn(
          'flex items-center gap-2 text-[14px] text-muted-fg transition-colors hover:text-foreground focus-visible:underline [&>svg]:size-3.5 [&>svg]:shrink-0',
          className
        )
      },
      props
    ),
    render,
    state: { slot: 'docs-link' }
  });

export { DocsLink, DocsLinks };
