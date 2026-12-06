import type { Route } from 'next';

import { SettingsIcon } from 'lucide-react';
import Link from 'next/link';

import { IconButton } from '@/components/ui/icon-button';
import { AccountAvatar } from '@/features/account/AccountAvatar';

import type { HeaderAccount } from './HeaderAccount';

import { AccountStatus } from './HeaderAccount';

interface MobileAccountProps {
  account: HeaderAccount;
  onLogin: HeaderAccount['onLogin'];
  onClose: () => void;
}

export const MobileAccount = ({ account, onClose, onLogin }: MobileAccountProps) => {
  const { user, profileHref } = account;
  if (!user)
    return <AccountStatus className='mb-2 w-full' session={account.session} onLogin={onLogin} />;

  const label = user.username ? `@${user.username}` : (user.name ?? 'Аккаунт');

  return (
    <div className='mb-2 flex shrink-0 items-center gap-2 rounded-20 bg-muted p-2'>
      {profileHref ? (
        <Link
          className='flex min-w-0 flex-1 items-center gap-3 rounded-12 px-1 focus-visible:ring-2 focus-visible:ring-foreground'
          href={profileHref}
          onClick={onClose}
        >
          <AccountAvatar user={user} />
          <span className='flex min-w-0 flex-col'>
            <span className='truncate font-bold'>{label}</span>
            <span className='text-[12px] text-foreground/75'>Открыть профиль</span>
          </span>
        </Link>
      ) : (
        <div className='flex min-w-0 flex-1 items-center gap-3 px-1'>
          <AccountAvatar user={user} />
          <span className='truncate font-bold'>{label}</span>
        </div>
      )}
      <IconButton
        asChild
        className='rounded-12 bg-background focus-visible:ring-foreground'
        variant='ghost'
      >
        <Link aria-label='Настройки' href={'/settings' as Route} onClick={onClose}>
          <SettingsIcon aria-hidden='true' className='size-[18px]' />
        </Link>
      </IconButton>
    </div>
  );
};
