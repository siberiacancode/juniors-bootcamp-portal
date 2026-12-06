import { rest } from 'mock-config-server';

import {
  ACCOUNT_ID_HEADER,
  accountUsernameSchema
} from '../../../../../tmp/api/juniorsbootcamp-service/account-settings';
import { getAccountByUsername, SESSION_COOKIE } from '../../../../database/accounts';
import { getAccountMutationAccess } from '../access';

export const patchAccountUsername = rest.patch<{ body: unknown }>(
  '/auth/account/username',
  (params) => {
    params.setHeader('Cache-Control', 'no-store');
    const access = getAccountMutationAccess(
      params.getCookie(SESSION_COOKIE),
      params.getRequestHeader(ACCOUNT_ID_HEADER)
    );
    if (!access.session) {
      params.setStatusCode(access.statusCode);
      return access;
    }

    const result = accountUsernameSchema.safeParse(params.request.body);
    if (!result.success) {
      params.setStatusCode(400);
      return { statusCode: 400, message: 'Invalid username' };
    }

    const { username } = result.data;
    const user = access.session.account.user;
    const existingAccount = getAccountByUsername(username);
    if (existingAccount?.user.id === user.id) {
      params.setStatusCode(400);
      return { statusCode: 400, message: 'Choose a different username' };
    }
    if (existingAccount) {
      params.setStatusCode(409);
      return { statusCode: 409, message: 'Username already taken' };
    }

    user.username = username;
    return user;
  }
);
