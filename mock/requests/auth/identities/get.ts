import { rest } from 'mock-config-server';

import { SESSION_COOKIE, sessions } from '../../../database/accounts';

export const getIdentities = rest.get('/auth/identities', (params) => {
  const session = sessions.get(params.getCookie(SESSION_COOKIE) ?? '');
  if (!session) {
    params.setStatusCode(401);
    return { statusCode: 401, error: 'Unauthorized', message: 'A valid session is required' };
  }
  return [session.account.github];
});
