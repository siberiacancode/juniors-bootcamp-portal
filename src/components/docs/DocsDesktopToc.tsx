'use client';

import type { TableOfContents } from 'fumadocs-core/toc';
import type { ComponentProps } from 'react';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { TOCItem, useActiveAnchor } from 'fumadocs-core/toc';

import { cn } from '@/lib/utils';

const DocsDesktopToc = ({ className, ...props }: ComponentProps<'nav'>) => (
  <nav className={cn('flex flex-col gap-2.5', className)} data-slot='docs-desktop-toc' {...props} />
);

const DocsDesktopTocTitle = ({ className, ...props }: ComponentProps<'p'>) => (
  <p
    className={cn(
      'text-[11px]/5 font-extrabold tracking-[0.08em] text-muted-fg uppercase',
      className
    )}
    data-slot='docs-desktop-toc-title'
    {...props}
  />
);

const DocsDesktopTocList = ({ className, ...props }: ComponentProps<'ul'>) => (
  <ul className={cn('flex flex-col', className)} data-slot='docs-desktop-toc-list' {...props} />
);

const DocsDesktopTocItem = ({ className, ...props }: ComponentProps<'li'>) => (
  <li
    className={cn(
      'data-[depth=3]:pl-3.5 data-[depth=4]:pl-7 data-[depth=5]:pl-10 data-[depth=6]:pl-14',
      className
    )}
    data-slot='docs-desktop-toc-item'
    {...props}
  />
);

const DocsDesktopTocLink = ({ className, render, ...props }: useRender.ComponentProps<'a'>) =>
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
    state: { slot: 'docs-desktop-toc-link' }
  });

interface DocsDesktopTocItemsProps {
  items: TableOfContents;
  onNavigate?: () => void;
}

const DocsDesktopTocItems = ({ items, onNavigate }: DocsDesktopTocItemsProps) => {
  const activeId = useActiveAnchor();

  return (
    <>
      {items.map((item) => (
        <DocsDesktopTocItem key={item.url} data-depth={item.depth}>
          <DocsDesktopTocLink
            aria-current={activeId === item.url.slice(1) ? 'location' : undefined}
            data-active={activeId === item.url.slice(1)}
            render={<TOCItem href={item.url} />}
            onClick={onNavigate}
          >
            {item.title}
          </DocsDesktopTocLink>
        </DocsDesktopTocItem>
      ))}
    </>
  );
};

export {
  DocsDesktopToc,
  DocsDesktopTocItem,
  DocsDesktopTocItems,
  DocsDesktopTocLink,
  DocsDesktopTocList,
  DocsDesktopTocTitle
};
