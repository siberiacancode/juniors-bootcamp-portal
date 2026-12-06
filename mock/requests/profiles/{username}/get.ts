import { rest } from 'mock-config-server';

import { createProfileFake } from '../../../../tmp/api/juniorsbootcamp-service/fakers';
import { getAccountByUsername, SESSION_COOKIE, sessions } from '../../../database/accounts';
import { profileProjects, unavailableProfiles } from '../../../database/profiles';

export const getProfile = rest.get<{ params: { username: string } }>(
  '/profiles/:username',
  (params) => {
    params.setHeader('Cache-Control', 'private, no-store');
    const account = getAccountByUsername(params.request.params.username);
    const username = account?.user.username;
    if (!account || !username) {
      params.setStatusCode(404);
      return { statusCode: 404, message: 'Profile not found' };
    }
    if (unavailableProfiles.has(account.user.id)) {
      params.setStatusCode(503);
      return { statusCode: 503, message: 'Profile temporarily unavailable' };
    }

    const session = sessions.get(params.getCookie(SESSION_COOKIE) ?? '');
    const isOwner = session?.account.user.id === account.user.id && !session.unavailable;
    const projects = profileProjects.get(account.user.id) ?? [];

    return createProfileFake({
      username,
      avatar: account.user.avatar,
      githubLogin: account.github.username ?? username,
      ownerId: isOwner ? account.user.id : null,
      projects: isOwner ? projects : projects.filter((project) => project.status === 'APPROVED')
    });
  }
);
