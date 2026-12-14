'use client';

import type { Route } from 'next';

import { useDisclosure } from '@siberiacancode/reactuse';
import {
  BookOpenIcon,
  BotIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  TextAlignStartIcon,
  XIcon
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useIntl } from 'react-intl';

import type { SkillGroup } from '@/types';

import { TASKS } from '@/app/(tasks)/tasks/_constants';
import {
  DocsLayoutSidebar,
  DocsMobileNavigation,
  DocsMobileNavigationBar,
  DocsMobileNavigationBody,
  DocsMobileNavigationClose,
  DocsMobileNavigationContent,
  DocsMobileNavigationDialog,
  DocsMobileNavigationHeader,
  DocsMobileNavigationTitle,
  DocsMobileNavigationTrigger,
  DocsSidebar,
  DocsSidebarFolder,
  DocsSidebarFolderContent,
  DocsSidebarFolderTrigger,
  DocsSidebarItem,
  DocsSidebarLink,
  DocsSidebarList
} from '@/components/docs';
import { IntlText } from '@/intl';

interface SkillsSidebarProps {
  groups: SkillGroup[];
}

export const SkillsSidebar = ({ groups }: SkillsSidebarProps) => {
  const intl = useIntl();
  const pathname = usePathname();
  const navigation = useDisclosure();

  const currentGroup = groups.find(({ items }) => items.some(({ url }) => url === pathname));
  const current = currentGroup?.items.find(({ url }) => url === pathname);

  const sidebar = (
    <DocsSidebar
      aria-label={intl.formatMessage({ id: 'header.docs.skills.title' })}
      className='gap-2 dark:[--color-muted:#161616]'
    >
      <span className='px-3 text-[12px] text-foreground/70'>
        <IntlText path='navigation.docs' />
      </span>
      <DocsSidebarFolder defaultOpen>
        <DocsSidebarFolderTrigger>
          <BotIcon aria-hidden className='size-4 shrink-0 text-muted-fg' />
          <span className='min-w-0 flex-1'>
            <IntlText path='header.docs.skills.title' />
          </span>
          <ChevronDownIcon
            aria-hidden
            className='size-4 shrink-0 text-muted-fg transition-transform group-data-panel-open/folder:rotate-180'
          />
        </DocsSidebarFolderTrigger>
        <DocsSidebarFolderContent className='pl-0'>
          <DocsSidebarList>
            <DocsSidebarItem>
              <DocsSidebarLink
                aria-current={pathname === '/skills' ? 'page' : undefined}
                className='pl-9 max-lg:py-2.5'
                render={<Link href='/skills' />}
                onClick={navigation.close}
              >
                <IntlText path='navigation.overview' />
              </DocsSidebarLink>
            </DocsSidebarItem>
            {groups.map(({ id, title, items }, index) => (
              <DocsSidebarItem key={id}>
                <DocsSidebarFolder
                  key={currentGroup?.id}
                  defaultOpen={currentGroup ? currentGroup.id === id : index === 0}
                >
                  <DocsSidebarFolderTrigger
                    className='gap-4 disabled:cursor-default disabled:hover:bg-transparent'
                    disabled={!items.length}
                  >
                    <span
                      aria-hidden
                      className='font-mono text-[12px] font-normal text-foreground/70'
                    >
                      {index + 1}
                    </span>
                    <span className='flex-1'>
                      <IntlText path={title as MessagePath} />
                    </span>
                    {!!items.length && (
                      <ChevronRightIcon
                        aria-hidden
                        className='size-4 transition-transform group-data-panel-open/folder:rotate-90'
                      />
                    )}
                  </DocsSidebarFolderTrigger>
                  <DocsSidebarFolderContent>
                    <DocsSidebarList>
                      {items.map(({ command, key, url }, itemIndex) => (
                        <DocsSidebarItem key={key}>
                          <DocsSidebarLink
                            aria-current={pathname === url ? 'page' : undefined}
                            className='flex gap-2 wrap-anywhere max-lg:py-2.5'
                            render={<Link href={url as Route} />}
                            onClick={navigation.close}
                          >
                            <span className='font-mono text-[12px] text-foreground/70'>
                              {index + 1}.{itemIndex + 1}
                            </span>
                            {command}
                          </DocsSidebarLink>
                        </DocsSidebarItem>
                      ))}
                    </DocsSidebarList>
                  </DocsSidebarFolderContent>
                </DocsSidebarFolder>
              </DocsSidebarItem>
            ))}
          </DocsSidebarList>
        </DocsSidebarFolderContent>
      </DocsSidebarFolder>
      <DocsSidebarLink
        className='flex items-center gap-3 font-bold'
        render={<Link href='/guides' />}
        onClick={navigation.close}
      >
        <BookOpenIcon aria-hidden className='size-4' />
        <IntlText path='navigation.guides' />
      </DocsSidebarLink>
      <span className='mt-5 px-3 text-[12px] text-foreground/70'>
        <IntlText path='navigation.tasks' />
      </span>
      <DocsSidebarList>
        {Object.values(TASKS).map(({ id, href, title }) => (
          <DocsSidebarItem key={id}>
            <DocsSidebarLink
              className='flex items-center justify-between font-bold'
              render={<Link href={href} />}
              onClick={navigation.close}
            >
              <IntlText path={title} />
              <ChevronRightIcon aria-hidden className='size-4 text-foreground/70' />
            </DocsSidebarLink>
          </DocsSidebarItem>
        ))}
      </DocsSidebarList>
    </DocsSidebar>
  );

  return (
    <>
      <DocsLayoutSidebar className='hidden lg:block'>{sidebar}</DocsLayoutSidebar>
      <DocsMobileNavigation className='contents space-y-0 lg:hidden'>
        <DocsMobileNavigationBar className='-mx-1 min-w-0'>
          <DocsMobileNavigationDialog open={navigation.opened} onOpenChange={navigation.toggle}>
            <DocsMobileNavigationTrigger>
              <TextAlignStartIcon aria-hidden className='size-4 shrink-0' />
              <span className='truncate'>
                <IntlText path='header.docs.skills.title' /> ·{' '}
                {current?.command ?? <IntlText path='navigation.overview' />}
              </span>
            </DocsMobileNavigationTrigger>
            <DocsMobileNavigationContent>
              <DocsMobileNavigationHeader>
                <DocsMobileNavigationTitle>
                  <IntlText path='label.navigation' />
                </DocsMobileNavigationTitle>
                <DocsMobileNavigationClose
                  aria-label={intl.formatMessage({ id: 'label.closeNavigation' })}
                >
                  <XIcon aria-hidden className='size-4.5' />
                </DocsMobileNavigationClose>
              </DocsMobileNavigationHeader>
              <DocsMobileNavigationBody>{sidebar}</DocsMobileNavigationBody>
            </DocsMobileNavigationContent>
          </DocsMobileNavigationDialog>
        </DocsMobileNavigationBar>
      </DocsMobileNavigation>
    </>
  );
};
