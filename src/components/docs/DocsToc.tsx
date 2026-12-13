'use client';

import type { TableOfContents } from 'fumadocs-core/toc';
import type { ComponentProps } from 'react';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { useBoolean, useWindowScroll } from '@siberiacancode/reactuse';
import { TOCItem, useActiveAnchor } from 'fumadocs-core/toc';

import { cn } from '@/lib/utils';

const DocsToc = ({ className, ...props }: ComponentProps<'nav'>) => (
  <nav className={cn('flex flex-col gap-2.5', className)} data-slot='docs-toc' {...props} />
);

const DocsTocTitle = ({ className, ...props }: ComponentProps<'p'>) => (
  <p
    className={cn(
      'text-[11px]/5 font-extrabold tracking-[0.08em] text-muted-fg uppercase',
      className
    )}
    data-slot='docs-toc-title'
    {...props}
  />
);

const DocsTocList = ({ className, ...props }: ComponentProps<'ul'>) => (
  <ul className={cn('flex flex-col', className)} data-slot='docs-toc-list' {...props} />
);

const DocsTocItem = ({ className, ...props }: ComponentProps<'li'>) => (
  <li
    className={cn(
      'data-[depth=3]:pl-3.5 data-[depth=4]:pl-7 data-[depth=5]:pl-10 data-[depth=6]:pl-14',
      className
    )}
    data-slot='docs-toc-item'
    {...props}
  />
);

const DocsTocLink = ({ className, render, ...props }: useRender.ComponentProps<'a'>) =>
  useRender({
    defaultTagName: 'a',
    props: mergeProps<'a'>(
      {
        className: cn(
          'flex items-center gap-2 rounded-8 py-1 text-[14px]/5 font-medium text-muted-fg transition-colors hover:text-foreground',
          'before:size-1.75 before:shrink-0 before:rounded-full before:bg-transparent',
          'data-[active=true]:font-extrabold data-[active=true]:text-foreground data-[active=true]:before:bg-action-primary',
          className
        )
      },
      props
    ),
    render,
    state: { slot: 'docs-toc-link' }
  });

interface DocsTocItemsProps {
  items: TableOfContents;
  onNavigate?: () => void;
}

const DocsTocItems = ({ items, onNavigate }: DocsTocItemsProps) => {
  const activeId = useActiveAnchor();

  return (
    <>
      {items.map((item) => (
        <DocsTocItem key={item.url} data-depth={item.depth}>
          <DocsTocLink
            aria-current={activeId === item.url.slice(1) ? 'location' : undefined}
            data-active={activeId === item.url.slice(1)}
            render={<TOCItem href={item.url} />}
            onClick={onNavigate}
          >
            {item.title}
          </DocsTocLink>
        </DocsTocItem>
      ))}
    </>
  );
};

const DocsTocScrollToTop = ({
  className,
  render,
  ...props
}: useRender.ComponentProps<'button'>) => {
  const [visible, toggleVisible] = useBoolean(false);

  const windowScroll = useWindowScroll(({ y }) => {
    toggleVisible(y > 200);
  });

  return useRender({
    defaultTagName: 'button',
    props: mergeProps<'button'>(
      {
        'aria-hidden': !visible,
        className: cn(
          'flex w-fit items-center gap-2 rounded-8 text-[14px]/5 text-muted-fg transition-[color,opacity] duration-150 outline-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring data-[visible=false]:pointer-events-none data-[visible=false]:opacity-0',
          className
        ),
        tabIndex: visible ? 0 : -1,
        type: 'button',
        onClick: () => windowScroll.scrollTo({ y: 0, behavior: 'smooth' })
      },
      props
    ),
    render,
    state: {
      slot: 'docs-toc-scroll-to-top',
      visible
    }
  });
};

export {
  DocsToc,
  DocsTocItem,
  DocsTocItems,
  DocsTocLink,
  DocsTocList,
  DocsTocScrollToTop,
  DocsTocTitle
};
