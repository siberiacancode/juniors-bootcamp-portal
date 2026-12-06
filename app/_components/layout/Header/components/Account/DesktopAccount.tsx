import type { Route } from 'next';

import { Menu } from '@base-ui/react/menu';
import { LayoutGridIcon, LogOutIcon, SettingsIcon, UserIcon } from 'lucide-react';
import Link from 'next/link';

import { IconButton } from '@/components/ui/icon-button';
import { AccountAvatar } from '@/features/account/AccountAvatar';
import { cn } from '@/lib/utils';

import type { HeaderAccount } from './HeaderAccount';

import { AccountStatus } from './HeaderAccount';

const MENU_ITEM_CLASS =
  'flex min-h-10 w-full cursor-pointer items-center gap-3 rounded-12 px-3 text-[14px] outline-none data-highlighted:bg-muted data-highlighted:outline-1 data-highlighted:-outline-offset-1 data-highlighted:outline-foreground/40 data-disabled:opacity-50';

interface DesktopAccountProps {
  account: HeaderAccount;
}

export const DesktopAccount = ({ account }: DesktopAccountProps) => {
  const { user, profileHref } = account;
  if (!user) return <AccountStatus session={account.session} onLogin={account.onLogin} />;

  const label = user.username ? `@${user.username}` : (user.name ?? 'Аккаунт');

  return (
    <Menu.Root>
      <Menu.Trigger
        render={
          <IconButton
            rounded
            className='bg-muted hover:bg-secondary focus-visible:ring-foreground'
            variant='ghost'
          />
        }
        aria-label={`Меню аккаунта ${label}`}
      >
        <AccountAvatar user={user} />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align='end' className='z-50' sideOffset={10}>
          <Menu.Popup
            aria-label='Аккаунт'
            className='w-66 rounded-24 border border-border-soft bg-background p-2 text-foreground shadow-lg outline-none'
          >
            <div className='mb-1 flex items-center gap-3 p-2'>
              <AccountAvatar user={user} />
              <span className='truncate text-[14px] font-bold'>{label}</span>
            </div>
            {profileHref ? (
              <>
                <Menu.LinkItem
                  closeOnClick
                  className={MENU_ITEM_CLASS}
                  render={<Link href={profileHref} />}
                >
                  <UserIcon aria-hidden='true' className='size-4 text-foreground/75' />
                  Профиль
                </Menu.LinkItem>
                <Menu.LinkItem
                  closeOnClick
                  className={MENU_ITEM_CLASS}
                  render={<Link href={`${profileHref}#projects`} />}
                >
                  <LayoutGridIcon aria-hidden='true' className='size-4 text-foreground/75' />
                  Мои проекты
                </Menu.LinkItem>
              </>
            ) : null}
            <Menu.LinkItem
              closeOnClick
              className={MENU_ITEM_CLASS}
              render={<Link href={'/settings' as Route} />}
            >
              <SettingsIcon aria-hidden='true' className='size-4 text-foreground/75' />
              Настройки
            </Menu.LinkItem>
            <Menu.Separator className='my-1 h-px bg-border-soft' />
            <Menu.Item
              className={cn(MENU_ITEM_CLASS, 'text-(--color-red-700) dark:text-danger')}
              disabled={account.isLoggingOut}
              onClick={account.onLogout}
            >
              <LogOutIcon aria-hidden='true' className='size-4' />
              Выйти
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
};
