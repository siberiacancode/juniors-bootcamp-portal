'use client';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';

import { cn } from '@/lib/utils';

const DocsPager = ({ className, render, ...props }: useRender.ComponentProps<'nav'>) =>
  useRender({
    defaultTagName: 'nav',
    props: mergeProps<'nav'>(
      {
        className: cn('my-14 grid gap-3 sm:grid-cols-2', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-pager' }
  });

type DocsPagerLinkProps = useRender.ComponentProps<'a'> & {
  direction: 'next' | 'previous';
};

const DocsPagerLink = ({ className, direction, render, ...props }: DocsPagerLinkProps) =>
  useRender({
    defaultTagName: 'a',
    props: mergeProps<'a'>(
      {
        className: cn(
          'group/pager flex min-h-26 min-w-0 flex-col justify-center rounded-24 bg-muted p-5 transition-colors outline-none hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring',
          'data-[direction=next]:text-right sm:data-[direction=next]:col-start-2',
          className
        )
      },
      props
    ),
    render,
    state: { slot: 'docs-pager-link', direction }
  });

const DocsPagerLabel = ({ className, render, ...props }: useRender.ComponentProps<'span'>) =>
  useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className: cn(
          'mb-2 flex items-center gap-2 text-[13px] text-muted-fg',
          'group-data-[direction=next]/pager:justify-end',
          className
        )
      },
      props
    ),
    render,
    state: { slot: 'docs-pager-label' }
  });

const DocsPagerTitle = ({ className, render, ...props }: useRender.ComponentProps<'span'>) =>
  useRender({
    defaultTagName: 'span',
    props: mergeProps<'span'>(
      {
        className: cn('text-[18px] font-bold', className)
      },
      props
    ),
    render,
    state: { slot: 'docs-pager-title' }
  });

export { DocsPager, DocsPagerLabel, DocsPagerLink, DocsPagerTitle };
