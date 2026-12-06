import { rest } from 'mock-config-server';

import {
  ACCOUNT_ID_HEADER,
  accountAvatarSchema
} from '../../../../../tmp/api/juniorsbootcamp-service/account-settings';
import { SESSION_COOKIE } from '../../../../database/accounts';
import { getAccountMutationAccess } from '../access';

export const patchAccountAvatar = rest.patch<{ body: unknown }>(
  '/auth/account/avatar',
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

    const result = accountAvatarSchema.safeParse(params.request.body);
    if (!result.success) {
      params.setStatusCode(400);
      return { statusCode: 400, message: 'Invalid avatar' };
    }

    const user = access.session.account.user;
    user.avatar = result.data.avatar;
    return user;
  }
);
