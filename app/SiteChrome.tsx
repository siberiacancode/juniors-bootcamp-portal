'use client';

import type { ReactNode } from 'react';

import { useSelectedLayoutSegment } from 'next/navigation';

interface SiteChromeProps {
  children: ReactNode;
  footer: ReactNode;
  header: ReactNode;
}

export const SiteChrome = ({ children, footer, header }: SiteChromeProps) => {
  const isLogin = useSelectedLayoutSegment() === 'login';

  return (
    <>
      {isLogin ? null : header}
      <div className='flex flex-1 flex-col'>{children}</div>
      {isLogin ? null : footer}
    </>
  );
};
