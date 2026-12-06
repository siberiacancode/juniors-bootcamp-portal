import type { QueryClient } from '@tanstack/react-query';

import { ResponseError } from '@siberiacancode/fetches';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { CurrentUser } from '@/generated/api/juniorsbootcamp-service/types.gen';

import {
  clearAccountSession,
  isUnauthorized,
  OWNER_QUERY_KEY,
  SESSION_QUERY_KEY
} from '@/features/account/session';

import type {
  PatchAccountAvatarData,
  PatchAccountUsernameData,
  PostProfileProjectData,
  Profile
} from './types';

import { ACCOUNT_ID_HEADER } from './account-settings';
import {
  deleteAccount,
  deleteProfileProject,
  getProfile,
  patchAccountAvatar,
  patchAccountUsername,
  postProfileProject
} from './requests';

const PUBLIC_PROFILE_QUERY_KEY = 'public-profile';

const profileQueryKey = (username: string, viewerId?: string) =>
  viewerId
    ? [...OWNER_QUERY_KEY, viewerId, 'profile', username]
    : [PUBLIC_PROFILE_QUERY_KEY, username];

const profileQueries = (username: string | null) => ({
  predicate: ({ queryKey }: { queryKey: readonly unknown[] }) => {
    const profileUsername =
      queryKey[0] === PUBLIC_PROFILE_QUERY_KEY
        ? queryKey[1]
        : queryKey[0] === OWNER_QUERY_KEY[0] && queryKey[2] === 'profile'
          ? queryKey[3]
          : undefined;
    return (
      typeof profileUsername === 'string' &&
      profileUsername.toLowerCase() === username?.toLowerCase()
    );
  }
});

export const useGetProfileQuery = (username: string, viewerId?: string, publicProfile?: Profile) =>
  useQuery({
    queryKey: profileQueryKey(username, viewerId),
    initialData: viewerId ? undefined : publicProfile,
    gcTime: viewerId ? 0 : undefined,
    retry: false,
    queryFn: async ({ signal }) => {
      const profile = await getProfile({
        path: { username },
        config: { credentials: viewerId ? 'include' : 'omit', signal }
      });
      if (profile?.ownerId && profile.ownerId !== viewerId) {
        throw new Error('Profile response does not match the current viewer');
      }
      return profile;
    }
  });

export const usePostProfileProjectMutation = (username: string, ownerId: string) => {
  const queryClient = useQueryClient();
  const queryKey = profileQueryKey(username, ownerId);

  return useMutation({
    mutationFn: (body: PostProfileProjectData['body']) =>
      postProfileProject({ body, path: { username } }),
    onSuccess: async (project) => {
      await queryClient.cancelQueries({ queryKey, exact: true });
      queryClient.setQueryData<Profile>(queryKey, (profile) =>
        profile?.ownerId === ownerId && !profile.projects.some(({ id }) => id === project.id)
          ? { ...profile, projects: [...profile.projects, project] }
          : profile
      );
    }
  });
};

export const useDeleteProfileProjectMutation = (username: string, ownerId: string) => {
  const queryClient = useQueryClient();
  const queryKey = profileQueryKey(username, ownerId);

  return useMutation({
    mutationFn: (projectId: string) => deleteProfileProject({ path: { projectId, username } }),
    onSuccess: async (_, projectId) => {
      const publicQueryKey = profileQueryKey(username);
      await Promise.all([
        queryClient.cancelQueries({ queryKey, exact: true }),
        queryClient.cancelQueries({ queryKey: publicQueryKey, exact: true })
      ]);
      const removeProject = (profile?: Profile | null) =>
        profile
          ? { ...profile, projects: profile.projects.filter(({ id }) => id !== projectId) }
          : profile;

      queryClient.setQueryData<Profile | null>(queryKey, removeProject);
      queryClient.setQueryData<Profile | null>(publicQueryKey, removeProject);
      void queryClient.invalidateQueries({ queryKey: publicQueryKey, exact: true });
    }
  });
};

const refreshAccountSession = (queryClient: QueryClient, error: Error) => {
  if (isUnauthorized(error)) return clearAccountSession(queryClient);
  if (error instanceof ResponseError && error.response.status === 412) {
    return queryClient.invalidateQueries({ queryKey: SESSION_QUERY_KEY });
  }
};

const useAccountUpdateOptions = (user: CurrentUser) => {
  const queryClient = useQueryClient();

  return {
    networkMode: 'always' as const,
    onError: (error: Error) => refreshAccountSession(queryClient, error),
    onSuccess: async (updatedUser: CurrentUser) => {
      const profiles = profileQueries(user.username);
      await Promise.all([
        queryClient.cancelQueries({ queryKey: SESSION_QUERY_KEY }),
        queryClient.cancelQueries(profiles)
      ]);
      queryClient.setQueryData<CurrentUser | null>(SESSION_QUERY_KEY, (currentUser) =>
        currentUser?.id === updatedUser.id ? updatedUser : currentUser
      );
      if (updatedUser.username !== user.username) {
        queryClient.removeQueries(profiles);
        queryClient.removeQueries(profileQueries(updatedUser.username));
        return;
      }
      queryClient.setQueriesData<Profile | null>(profiles, (profile) =>
        profile ? { ...profile, avatar: updatedUser.avatar } : profile
      );
    }
  };
};

export const usePatchAccountAvatarMutation = (user: CurrentUser) =>
  useMutation({
    ...useAccountUpdateOptions(user),
    mutationFn: (body: PatchAccountAvatarData['body']) =>
      patchAccountAvatar({ body, headers: { [ACCOUNT_ID_HEADER]: user.id } })
  });

export const usePatchAccountUsernameMutation = (user: CurrentUser) =>
  useMutation({
    ...useAccountUpdateOptions(user),
    mutationFn: (body: PatchAccountUsernameData['body']) =>
      patchAccountUsername({ body, headers: { [ACCOUNT_ID_HEADER]: user.id } })
  });

export const useDeleteAccountMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    networkMode: 'always',
    mutationFn: (user: Pick<CurrentUser, 'id' | 'username'>) =>
      deleteAccount({ headers: { [ACCOUNT_ID_HEADER]: user.id } }),
    onError: (error) => refreshAccountSession(queryClient, error),
    onSuccess: async (_, user) => {
      queryClient.removeQueries(profileQueries(user.username));
      await clearAccountSession(queryClient);
    }
  });
};
