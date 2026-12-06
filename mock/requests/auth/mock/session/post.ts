import { rest } from 'mock-config-server';

import { SESSION_COOKIE, sessions } from '../../../../database/accounts';

export const postSessionScenario = rest.post<{ queries: { state?: unknown } }>(
  '/auth/mock/session',
  (params) => {
    const sessionId = params.getCookie(SESSION_COOKIE) ?? '';
    const session = sessions.get(sessionId);
    if (!session) {
      params.setStatusCode(401);
      return { statusCode: 401, error: 'Unauthorized', message: 'A valid session is required' };
    }

    const state = params.request.query.state;
    if (state === 'expired') sessions.delete(sessionId);
    else if (state === 'unavailable' || state === 'available')
      session.unavailable = state === 'unavailable';
    else if (state === 'delete-unavailable' || state === 'delete-available')
      session.isAccountDeletionUnavailable = state === 'delete-unavailable';
    else {
      params.setStatusCode(400);
      return {
        statusCode: 400,
        message: 'Choose expired, unavailable, available, delete-unavailable or delete-available'
      };
    }
    params.setStatusCode(204);
    return null;
  }
);
