'use client';

import { useMediaQuery } from '@siberiacancode/reactuse';
import { Fragment, useRef, useState } from 'react';

import type { tasksSource } from '@/lib/source';

import { useLogout, useSession } from '@/features/account/session';
import { USERNAME_PATTERN } from '@/features/account/username';

import type { HeaderAccount } from './components/Account/HeaderAccount';

import { DesktopHeader, MobileHeader } from './components';
import { LoginDialog } from './components/Account/LoginDialog';

interface HeaderContentProps {
  tree: typeof tasksSource.pageTree.children;
}

export const HeaderContent = ({ tree }: HeaderContentProps) => {
  const isDesktop = useMediaQuery('(min-width: 861px)');
  const session = useSession();
  const logout = useLogout();
  const [returnTo, setReturnTo] = useState<string | null>(null);
  const desktopHomeRef = useRef<HTMLAnchorElement>(null);
  const mobileMenuTriggerRef = useRef<HTMLButtonElement>(null);
  const loginTriggerRef = useRef<HTMLButtonElement>(null);

  const user = session.isSuccess ? session.data : null;
  const username = user?.username;
  const account: HeaderAccount = {
    session,
    user,
    profileHref: username && USERNAME_PATTERN.test(username) ? `/u/${username}` : null,
    isLoggingOut: logout.isPending,
    onLogout: () => logout.mutate(),
    onLogin: (trigger) => {
      loginTriggerRef.current = trigger;
      const { pathname, search, hash } = window.location;
      setReturnTo(`${pathname}${search}${hash}`);
    }
  };

  return (
    <>
      {/* Закрываем меню в порталах при смене варианта хедера. */}
      <Fragment key={isDesktop ? 'desktop' : 'mobile'}>
        <DesktopHeader account={account} homeRef={desktopHomeRef} tree={tree} />
        <MobileHeader
          account={account}
          isLoginOpen={returnTo !== null}
          menuTriggerRef={mobileMenuTriggerRef}
        />
      </Fragment>
      {logout.isError ? (
        <p
          className='content-container py-2 text-[14px] text-(--color-red-700) dark:text-danger'
          role='status'
        >
          Не удалось выйти из аккаунта. Попробуйте снова.
        </p>
      ) : null}
      <LoginDialog
        finalFocus={() => {
          const trigger = loginTriggerRef.current;
          if (trigger?.getClientRects().length) return trigger;
          return isDesktop ? desktopHomeRef.current : mobileMenuTriggerRef.current;
        }}
        returnTo={returnTo}
        onClose={() => setReturnTo(null)}
      />
    </>
  );
};
