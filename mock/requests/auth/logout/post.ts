import { rest } from 'mock-config-server';

import { SESSION_COOKIE, SESSION_COOKIE_OPTIONS, sessions } from '../../../database/accounts';

export const postLogout = rest.post('/auth/logout', (params) => {
  if (!sessions.delete(params.getCookie(SESSION_COOKIE) ?? '')) {
    params.setStatusCode(401);
    return { statusCode: 401, error: 'Unauthorized', message: 'A valid session is required' };
  }
  params.clearCookie(SESSION_COOKIE, SESSION_COOKIE_OPTIONS);
  params.setStatusCode(204);
  return null;
});
