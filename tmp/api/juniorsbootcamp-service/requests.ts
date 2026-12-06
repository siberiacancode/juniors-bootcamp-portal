import type { FetchesRequestParams } from '@siberiacancode/apicraft';

import { ResponseError } from '@siberiacancode/fetches';

import type { CurrentUser } from '@/generated/api/juniorsbootcamp-service/types.gen';

import { instance } from '@/utils/api/juniorsbootcamp-service';

import type {
  AccountMutationData,
  DeleteProfileProjectData,
  GetProfileData,
  PatchAccountAvatarData,
  PatchAccountUsernameData,
  PostProfileProjectData,
  Profile,
  ProfileProject
} from './types';

import { ACCOUNT_ID_HEADER } from './account-settings';

export const getProfile = async ({ config, path }: FetchesRequestParams<GetProfileData>) => {
  try {
    const response = await instance.get<Profile | null>(
      `/profiles/${encodeURIComponent(path.username)}`,
      {
        ...config,
        cache: 'no-store'
      }
    );
    if (!response.data?.username || !Array.isArray(response.data.projects)) {
      throw new Error('Invalid profile response');
    }
    if (
      config?.credentials === 'omit' &&
      (response.data.ownerId ||
        response.data.projects.some((project) => project.status !== 'APPROVED'))
    ) {
      throw new Error('Public profile response contains owner data');
    }
    return response.data;
  } catch (error) {
    if (error instanceof ResponseError && error.response.status === 404) return null;
    throw error;
  }
};

export const postProfileProject = async ({
  body,
  config,
  path
}: FetchesRequestParams<PostProfileProjectData>) => {
  const response = await instance.post<ProfileProject | null>(
    `/profiles/${encodeURIComponent(path.username)}/projects`,
    body,
    { ...config, credentials: 'include' }
  );
  if (!response.data?.id) throw new Error('Invalid project response');
  return response.data;
};

export const deleteProfileProject = ({
  config,
  path
}: FetchesRequestParams<DeleteProfileProjectData>) =>
  instance.delete<void>(
    `/profiles/${encodeURIComponent(path.username)}/projects/${encodeURIComponent(path.projectId)}`,
    { ...config, credentials: 'include' }
  );

export const patchAccountAvatar = async ({
  body,
  config,
  headers
}: FetchesRequestParams<PatchAccountAvatarData>) => {
  const response = await instance.patch<CurrentUser | null>('/auth/account/avatar', body, {
    ...config,
    credentials: 'include',
    headers
  });
  if (
    !response.data ||
    response.data.id !== headers[ACCOUNT_ID_HEADER] ||
    response.data.avatar !== body.avatar
  ) {
    throw new Error('Invalid account avatar response');
  }
  return response.data;
};

export const patchAccountUsername = async ({
  body,
  config,
  headers
}: FetchesRequestParams<PatchAccountUsernameData>) => {
  const response = await instance.patch<CurrentUser | null>('/auth/account/username', body, {
    ...config,
    credentials: 'include',
    headers
  });
  if (
    !response.data ||
    response.data.id !== headers[ACCOUNT_ID_HEADER] ||
    response.data.username !== body.username
  ) {
    throw new Error('Invalid account username response');
  }
  return response.data;
};

export const deleteAccount = async ({
  config,
  headers
}: FetchesRequestParams<AccountMutationData>) => {
  const response = await instance.delete<void>('/auth/account', {
    ...config,
    credentials: 'include',
    headers
  });
  if (response.status !== 204) throw new Error('Invalid account deletion response');
};
