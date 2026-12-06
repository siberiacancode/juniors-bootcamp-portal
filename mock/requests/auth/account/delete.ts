import { rest } from 'mock-config-server';

import { ACCOUNT_ID_HEADER } from '../../../../tmp/api/juniorsbootcamp-service/account-settings';
import { removeAccount, SESSION_COOKIE, SESSION_COOKIE_OPTIONS } from '../../../database/accounts';
import {
  deletedProfileProjectOwners,
  profileProjects,
  unavailableProfileProjects,
  unavailableProfiles
} from '../../../database/profiles';
import { getAccountMutationAccess } from './access';

export const deleteAccount = rest.delete('/auth/account', (params) => {
  const access = getAccountMutationAccess(
    params.getCookie(SESSION_COOKIE),
    params.getRequestHeader(ACCOUNT_ID_HEADER)
  );
  if (!access.session) {
    params.setStatusCode(access.statusCode);
    return access;
  }
  if (access.session.isAccountDeletionUnavailable) {
    params.setStatusCode(503);
    return { statusCode: 503, message: 'Account deletion temporarily unavailable' };
  }

  const account = access.session.account;
  const userId = account.user.id;
  removeAccount(account);
  profileProjects.delete(userId);
  unavailableProfiles.delete(userId);
  unavailableProfileProjects.delete(userId);
  for (const [projectId, ownerId] of deletedProfileProjectOwners) {
    if (ownerId === userId) deletedProfileProjectOwners.delete(projectId);
  }

  params.clearCookie(SESSION_COOKIE, SESSION_COOKIE_OPTIONS);
  params.setStatusCode(204);
  return null;
});
