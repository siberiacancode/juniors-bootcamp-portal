import type { Route } from 'next';

import { LINKS } from '@/constants';

export const NAVIGATION = [
  {
    href: '/tasks',
    label: 'navigation.tasks'
  },
  {
    href: '/guides',
    label: 'navigation.guides'
  },
  {
    href: '/qa',
    label: 'navigation.qa'
  },
  {
    href: '/projects',
    label: 'navigation.projects'
  }
] as const satisfies { href: Route; label: string }[];

export const OPENSOURCE = [
  {
    href: LINKS.OPENSOURCE.REACTUSE,
    label: 'reactuse'
  },
  {
    href: LINKS.OPENSOURCE.MOCK_CONFIG,
    label: 'mock-config'
  },
  {
    href: LINKS.OPENSOURCE.APICRAFT,
    label: 'apicraft'
  },
  {
    href: LINKS.OPENSOURCE.FETCHES,
    label: 'fetches'
  }
] as const;
