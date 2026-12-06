import { rest } from 'mock-config-server';
import { randomUUID } from 'node:crypto';

import {
  getOrCreateAccount,
  SESSION_COOKIE,
  SESSION_COOKIE_OPTIONS,
  sessions,
  TRANSACTION_COOKIE,
  TRANSACTION_COOKIE_OPTIONS
} from '../../../../database/accounts';

const LOGINS = new Map([
  ['demo-free', 'junior'],
  ['demo-taken', 'alex'],
  ['demo-invalid', 'juni-dev']
]);

export const githubCallback = rest.get<{
  queries: { code?: unknown; error?: unknown; state?: unknown };
}>('/auth/github/callback', (params) => {
  const query = params.request.query;
  const state = params.getCookie(TRANSACTION_COOKIE);
  const hasTransaction = !!state && state === query.state;
  if (hasTransaction) params.clearCookie(TRANSACTION_COOKIE, TRANSACTION_COOKIE_OPTIONS);

  const code = typeof query.code === 'string' ? query.code : '';
  const githubLogin = LOGINS.get(code);
  if (hasTransaction && githubLogin && query.error === undefined) {
    const account = getOrCreateAccount(code, githubLogin);
    sessions.delete(params.getCookie(SESSION_COOKIE) ?? '');
    const sessionId = randomUUID();
    sessions.set(sessionId, { account, unavailable: false });
    params.setCookie(SESSION_COOKIE, sessionId, SESSION_COOKIE_OPTIONS);
    params.response.redirect(303, '/login?oauth=success');
  } else {
    const result = hasTransaction && query.error === 'access_denied' ? 'cancelled' : 'error';
    params.response.redirect(303, `/login?oauth=${result}`);
  }
  return null;
});
