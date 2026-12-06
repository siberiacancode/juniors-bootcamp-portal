import { rest } from 'mock-config-server';

import { createProfileProjectFake } from '../../../../../tmp/api/juniorsbootcamp-service/fakers';
import { addProfileProjectFormSchema } from '../../../../../tmp/api/juniorsbootcamp-service/profile-project';
import { SESSION_COOKIE } from '../../../../database/accounts';
import { profileProjects, profileRepositories } from '../../../../database/profiles';
import { getProjectMutationAccess } from './access';

export const postProfileProject = rest.post<{ body: unknown; params: { username: string } }>(
  '/profiles/:username/projects',
  (params) => {
    const access = getProjectMutationAccess(
      params.request.params.username,
      params.getCookie(SESSION_COOKIE)
    );
    if (!access.account) {
      params.setStatusCode(access.statusCode);
      return access;
    }

    const input = addProfileProjectFormSchema.safeParse(params.request.body);
    if (!input.success) {
      params.setStatusCode(400);
      return { statusCode: 400, message: 'A repository name and a supported task are required' };
    }

    const { repository, task } = input.data;
    const matchingRepositories = profileRepositories.filter(
      ({ name }) => name.toLowerCase() === repository.toLowerCase()
    );
    const ownRepository = matchingRepositories.find(
      ({ owner }) => owner === access.account.github.username
    );

    if (!ownRepository && matchingRepositories.some(({ isPublic }) => isPublic)) {
      params.setStatusCode(422);
      return { statusCode: 422, code: 'REPOSITORY_OWNER_MISMATCH' };
    }
    if (!ownRepository?.isPublic) {
      params.setStatusCode(422);
      return { statusCode: 422, code: 'REPOSITORY_UNAVAILABLE' };
    }

    const userId = access.account.user.id;
    const projects = profileProjects.get(userId) ?? [];
    const existingProject = projects.find(
      (project) => project.repository === ownRepository.name && project.task === task
    );
    if (existingProject) return existingProject;

    const project = createProfileProjectFake({
      repository: ownRepository.name,
      task,
      status: 'PENDING',
      description: ownRepository.description,
      framework: ownRepository.framework,
      language: ownRepository.language
    });
    profileProjects.set(userId, [...projects, project]);
    params.setStatusCode(201);
    return project;
  }
);
