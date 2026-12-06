import { rest } from 'mock-config-server';

import { getAccountByUsername } from '../../../../database/accounts';
import { unavailableProfileProjects, unavailableProfiles } from '../../../../database/profiles';

export const postProfileScenario = rest.post<{
  params: { username: string };
  queries: { state?: unknown };
}>('/profiles/:username/mock', (params) => {
  const account = getAccountByUsername(params.request.params.username);
  if (!account) {
    params.setStatusCode(404);
    return { statusCode: 404, message: 'Profile not found' };
  }

  const state = params.request.query.state;
  if (state === 'unavailable') unavailableProfiles.add(account.user.id);
  else if (state === 'available') unavailableProfiles.delete(account.user.id);
  else if (state === 'projects-unavailable') unavailableProfileProjects.add(account.user.id);
  else if (state === 'projects-available') unavailableProfileProjects.delete(account.user.id);
  else {
    params.setStatusCode(400);
    return {
      statusCode: 400,
      message: 'Choose unavailable, available, projects-unavailable or projects-available'
    };
  }

  params.setStatusCode(204);
  return null;
});
