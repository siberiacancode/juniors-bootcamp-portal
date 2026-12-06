import type {
  CurrentUser,
  IdentityListItem
} from '../../generated/api/juniorsbootcamp-service/types.gen';

import { USERNAME_PATTERN } from '../../src/features/account/username';
import { createAccountFake } from '../../tmp/api/juniorsbootcamp-service/fakers';

interface Account {
  github: IdentityListItem;
  user: CurrentUser;
}

const accounts = new Map<string, Account>();

export const getOrCreateAccount = (
  providerId: string,
  githubLogin: string,
  preferredUsername = githubLogin
) => {
  const existingAccount = accounts.get(providerId);
  if (existingAccount) return existingAccount;

  const used = new Set(
    Array.from(accounts.values(), (account) => account.user.username?.toLowerCase())
  );
  const normalized = preferredUsername.replace(/\W/g, '_').slice(0, 20);
  const stem = USERNAME_PATTERN.test(normalized) ? normalized : 'user';
  let username = stem;
  for (let suffix = 2; used.has(username.toLowerCase()); suffix += 1) {
    const ending = `_${suffix}`;
    username = `${stem.slice(0, 20 - ending.length)}${ending}`;
  }

  const account: Account = {
    user: createAccountFake(username),
    github: { provider: 'GITHUB', providerId, name: null, username: githubLogin, avatar: null }
  };
  accounts.set(providerId, account);
  return account;
};

getOrCreateAccount('demo-seeded', 'alex-original', 'alex');

export const getAccountByUsername = (username: string) =>
  Array.from(accounts.values()).find(
    (account) => account.user.username?.toLowerCase() === username.toLowerCase()
  );

export const SESSION_COOKIE = 'juniors_mock_session';
export const SESSION_COOKIE_OPTIONS = { httpOnly: true, sameSite: 'lax', path: '/' } as const;
export const TRANSACTION_COOKIE = 'juniors_mock_github';
export const TRANSACTION_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax',
  path: '/auth/github'
} as const;
export const sessions = new Map<
  string,
  { account: Account; unavailable: boolean; isAccountDeletionUnavailable?: boolean }
>();

export const removeAccount = (account: Account) => {
  accounts.delete(account.github.providerId);
  for (const [sessionId, session] of sessions) {
    if (session.account === account) sessions.delete(sessionId);
  }
};
