'use client';

import type { Node } from 'fumadocs-core/page-tree';
import type { Route } from 'next';

import { BookOpenIcon, ChevronDownIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  DocsSidebarFolder,
  DocsSidebarFolderContent,
  DocsSidebarFolderTrigger,
  DocsSidebarItem,
  DocsSidebarLabel,
  DocsSidebarLink,
  DocsSidebarList
} from './DocsNavigation';

interface DocsTreeItemsProps {
  nodes: Node[];
  onNavigate?: () => void;
}

export const DocsTreeItems = ({ nodes, onNavigate }: DocsTreeItemsProps) => {
  const pathname = usePathname();

  return (
    <DocsSidebarList>
      {nodes.map((node) => {
        if (node.type === 'separator')
          return (
            <DocsSidebarItem key={node.$id ?? String(node.name)}>
              <DocsSidebarLabel>{node.name}</DocsSidebarLabel>
            </DocsSidebarItem>
          );

        if (node.type === 'page')
          return (
            <DocsSidebarItem key={node.url}>
              <DocsSidebarLink
                aria-current={pathname === node.url ? 'page' : undefined}
                className='max-lg:py-2.5'
                render={<Link href={node.url as Route} />}
                onClick={onNavigate}
              >
                {node.name}
              </DocsSidebarLink>
            </DocsSidebarItem>
          );

        return (
          <DocsSidebarItem key={node.$id ?? String(node.name)}>
            <DocsSidebarFolder defaultOpen={node.defaultOpen ?? true}>
              <DocsSidebarFolderTrigger>
                <BookOpenIcon aria-hidden='true' className='size-4 shrink-0 text-muted-fg' />
                <span className='min-w-0 flex-1'>{node.name}</span>
                <ChevronDownIcon
                  aria-hidden='true'
                  className='size-4 shrink-0 text-muted-fg transition-transform group-data-panel-open/folder:rotate-180'
                />
              </DocsSidebarFolderTrigger>
              <DocsSidebarFolderContent>
                {node.index && (
                  <DocsSidebarLink
                    aria-current={pathname === node.index.url ? 'page' : undefined}
                    render={<Link href={node.index.url as Route} />}
                    onClick={onNavigate}
                  >
                    {node.index.name}
                  </DocsSidebarLink>
                )}
                <DocsTreeItems nodes={node.children} onNavigate={onNavigate} />
              </DocsSidebarFolderContent>
            </DocsSidebarFolder>
          </DocsSidebarItem>
        );
      })}
    </DocsSidebarList>
  );
};
