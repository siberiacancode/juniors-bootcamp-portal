import { rest } from 'mock-config-server';

import { SESSION_COOKIE } from '../../../../../database/accounts';
import { deletedProfileProjectOwners, profileProjects } from '../../../../../database/profiles';
import { getProjectMutationAccess } from '../access';

export const deleteProfileProject = rest.delete<{
  params: { projectId: string; username: string };
}>('/profiles/:username/projects/:projectId', (params) => {
  const { projectId, username } = params.request.params;
  const access = getProjectMutationAccess(username, params.getCookie(SESSION_COOKIE));
  if (!access.account) {
    params.setStatusCode(access.statusCode);
    return access;
  }

  const userId = access.account.user.id;
  if (deletedProfileProjectOwners.get(projectId) === userId) {
    params.setStatusCode(204);
    return null;
  }

  const projects = profileProjects.get(userId) ?? [];
  const remainingProjects = projects.filter(({ id }) => id !== projectId);
  if (remainingProjects.length === projects.length) {
    params.setStatusCode(404);
    return { statusCode: 404, message: 'Project not found' };
  }

  profileProjects.set(userId, remainingProjects);
  deletedProfileProjectOwners.set(projectId, userId);
  params.setStatusCode(204);
  return null;
});
