'use client';

import type { TableOfContents } from 'fumadocs-core/toc';
import type { ComponentProps, PropsWithChildren } from 'react';

import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { useDisclosure } from '@siberiacancode/reactuse';
import { TOCItem, useActiveAnchor } from 'fumadocs-core/toc';
import { createContext, use } from 'react';

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from '@/components/ui';
import { cn } from '@/lib/utils';

const DocsMobileTocCloseContext = createContext<(() => void) | undefined>(undefined);

const DocsMobileToc = ({ children }: PropsWithChildren) => {
  const menu = useDisclosure();
  return (
    <Drawer open={menu.opened} onOpenChange={menu.toggle}>
      <DocsMobileTocCloseContext value={menu.close}>{children}</DocsMobileTocCloseContext>
    </Drawer>
  );
};

const DocsMobileTocTrigger = ({ className, ...props }: ComponentProps<typeof DrawerTrigger>) => (
  <DrawerTrigger
    className={cn(
      'group -mr-1 ml-3 flex h-10 items-center gap-1 rounded-full bg-secondary px-3 data-popup-open:bg-primary data-popup-open:text-primary-fg lg:hidden',
      className
    )}
    data-slot='docs-mobile-toc-trigger'
    {...props}
  />
);

const DocsMobileTocContent = ({ className, ...props }: ComponentProps<typeof DrawerContent>) => (
  <DrawerContent
    className={cn(
      'rounded-t-[28px] border-0 **:data-[slot=drawer-swipe-handle]:mt-2 **:data-[slot=drawer-swipe-handle]:bg-foreground/15',
      className
    )}
    data-slot='docs-mobile-toc-content'
    {...props}
  />
);

const DocsMobileTocHeader = ({ className, ...props }: ComponentProps<typeof DrawerHeader>) => (
  <DrawerHeader
    className={cn('flex items-center justify-between gap-2 pt-1 pr-4 pb-2.5 pl-7', className)}
    data-slot='docs-mobile-toc-header'
    {...props}
  />
);

const DocsMobileTocTitle = ({ className, ...props }: ComponentProps<typeof DrawerTitle>) => (
  <DrawerTitle
    className={cn('text-[18px] font-extrabold', className)}
    data-slot='docs-mobile-toc-title'
    {...props}
  />
);

const DocsMobileTocClose = ({ className, ...props }: ComponentProps<typeof DrawerClose>) => (
  <DrawerClose
    className={cn('flex size-10 items-center justify-center rounded-full bg-secondary', className)}
    data-slot='docs-mobile-toc-close'
    {...props}
  />
);

const DocsMobileTocBody = ({ className, ...props }: ComponentProps<'nav'>) => (
  <nav
    className={cn(
      'flex min-h-0 flex-col gap-2.5 overflow-y-auto overscroll-contain px-3 pb-3',
      className
    )}
    data-slot='docs-mobile-toc-body'
    {...props}
  />
);

const DocsMobileTocFooter = ({ className, ...props }: ComponentProps<typeof DrawerFooter>) => (
  <DrawerFooter
    className={cn('mx-4 border-t border-border-soft px-0', className)}
    data-slot='docs-mobile-toc-footer'
    {...props}
  />
);

const DocsMobileTocList = ({ className, ...props }: ComponentProps<'ul'>) => (
  <ul
    className={cn('flex flex-col gap-0.5', className)}
    data-slot='docs-mobile-toc-list'
    {...props}
  />
);

const DocsMobileTocItem = ({ className, ...props }: ComponentProps<'li'>) => (
  <li
    className={cn(
      'data-[depth=3]:pl-3.5 data-[depth=4]:pl-7 data-[depth=5]:pl-10 data-[depth=6]:pl-14',
      className
    )}
    data-slot='docs-mobile-toc-item'
    {...props}
  />
);

const DocsMobileTocLink = ({ className, render, ...props }: useRender.ComponentProps<'a'>) =>
  useRender({
    defaultTagName: 'a',
    props: mergeProps<'a'>(
      {
        className: cn(
          'flex min-h-12 items-center gap-2.5 rounded-16 px-4 py-1 text-[16px]/5 font-semibold text-foreground transition-colors hover:bg-muted',
          'data-[active=true]:bg-muted data-[active=true]:font-bold data-[active=true]:before:size-1.5 data-[active=true]:before:shrink-0 data-[active=true]:before:rounded-full data-[active=true]:before:bg-action-primary',
          className
        )
      },
      props
    ),
    render,
    state: { slot: 'docs-mobile-toc-link' }
  });

interface DocsMobileTocItemsProps {
  items: TableOfContents;
}

const DocsMobileTocItems = ({ items }: DocsMobileTocItemsProps) => {
  const close = use(DocsMobileTocCloseContext);
  const activeId = useActiveAnchor();

  return (
    <>
      {items.map((item) => (
        <DocsMobileTocItem key={item.url} data-depth={item.depth}>
          <DocsMobileTocLink
            aria-current={activeId === item.url.slice(1) ? 'location' : undefined}
            data-active={activeId === item.url.slice(1)}
            render={<TOCItem href={item.url} />}
            onClick={close}
          >
            {item.title}
          </DocsMobileTocLink>
        </DocsMobileTocItem>
      ))}
    </>
  );
};

export {
  DocsMobileToc,
  DocsMobileTocBody,
  DocsMobileTocClose,
  DocsMobileTocContent,
  DocsMobileTocFooter,
  DocsMobileTocHeader,
  DocsMobileTocItem,
  DocsMobileTocItems,
  DocsMobileTocLink,
  DocsMobileTocList,
  DocsMobileTocTitle,
  DocsMobileTocTrigger
};
