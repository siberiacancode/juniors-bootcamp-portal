import { sessions } from '../../../database/accounts';

export const getAccountMutationAccess = (sessionId?: string, expectedAccountId?: unknown) => {
  const session = sessions.get(sessionId ?? '');
  if (!session) return { statusCode: 401, message: 'A valid session is required' } as const;
  if (session.account.user.id !== expectedAccountId) {
    return { statusCode: 412, message: 'The current account does not match the request' } as const;
  }
  if (session.unavailable)
    return { statusCode: 503, message: 'Session storage unavailable' } as const;
  return { session };
};
