import { getAccountByUsername, sessions } from '../../../../database/accounts';
import { unavailableProfileProjects } from '../../../../database/profiles';

export const getProjectMutationAccess = (username: string, sessionId?: string) => {
  const session = sessions.get(sessionId ?? '');
  if (!session) return { statusCode: 401, message: 'A valid session is required' } as const;

  const account = getAccountByUsername(username);
  if (account?.user.id !== session.account.user.id) {
    return { statusCode: 403, message: 'Profile belongs to another account' } as const;
  }

  if (session.unavailable || unavailableProfileProjects.has(account.user.id)) {
    return { statusCode: 503, message: 'Project service temporarily unavailable' } as const;
  }

  return { account };
};
