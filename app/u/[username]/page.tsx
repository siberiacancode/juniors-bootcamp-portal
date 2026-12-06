import type { Metadata } from 'next';

import { notFound } from 'next/navigation';
import { cache } from 'react';

import { USERNAME_PATTERN } from '@/features/account/username';
import { getProfile } from '@/tmp/api/juniorsbootcamp-service/requests';

import { ProfileContent } from './ProfileContent';

const loadPublicProfile = cache(async (username: string) => {
  if (!USERNAME_PATTERN.test(username)) return null;
  // The route HTML and RSC payload are public, including on an authenticated visit.
  return getProfile({
    path: { username },
    config: {
      credentials: 'omit',
      baseURL:
        process.env.NODE_ENV === 'development' && process.env.JUNIORS_AUTH_MOCK === '1'
          ? 'http://127.0.0.1:7777'
          : undefined
    }
  }).catch(() => undefined);
});

export const generateMetadata = async ({
  params
}: PageProps<'/u/[username]'>): Promise<Metadata> => {
  const { username } = await params;
  const profile = await loadPublicProfile(username);
  return {
    title: `@${profile?.username ?? username} — Juniors Bootcamp`,
    robots: { index: false }
  };
};

const ProfilePage = async ({ params }: PageProps<'/u/[username]'>) => {
  const { username } = await params;
  const publicProfile = await loadPublicProfile(username);
  if (publicProfile === null) notFound();

  return <ProfileContent key={username} publicProfile={publicProfile} username={username} />;
};

export default ProfilePage;
