import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { useGitHubIdentity, useSession } from '@/features/account/session';
import { useDeleteAccountMutation } from '@/tmp/api/juniorsbootcamp-service/hooks';

const SESSION_REFRESH_INTERVAL = 30_000;

export const useSettings = () => {
  const router = useRouter();
  const session = useSession(true, SESSION_REFRESH_INTERVAL);
  const user = session.isSuccess ? session.data : null;
  const github = useGitHubIdentity(user?.id);
  const deletion = useDeleteAccountMutation();
  const shouldSignIn =
    session.isSuccess &&
    user === null &&
    !session.isFetching &&
    !deletion.isPending &&
    !deletion.isSuccess;

  useEffect(() => {
    if (shouldSignIn) router.replace('/login?returnTo=%2Fsettings');
  }, [router, shouldSignIn]);

  return { state: { deletion, github, session, user } };
};
