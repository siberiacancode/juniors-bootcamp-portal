import { rest } from 'mock-config-server';

import { SESSION_COOKIE, sessions } from '../../../database/accounts';

export const getMe = rest.get('/auth/me', (params) => {
  const session = sessions.get(params.getCookie(SESSION_COOKIE) ?? '');
  if (!session) {
    params.setStatusCode(401);
    return { statusCode: 401, error: 'Unauthorized', message: 'A valid session is required' };
  }
  if (session.unavailable) {
    params.setStatusCode(503);
    return { statusCode: 503, message: 'Session storage unavailable' };
  }
  return session.account.user;
});
