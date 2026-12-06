import type { QueryClient } from '@tanstack/react-query';

import { ResponseError } from '@siberiacancode/fetches';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { CurrentUser } from '@/generated/api/juniorsbootcamp-service/types.gen';

import {
  getAuthIdentities,
  getAuthMe,
  postAuthLogout
} from '@/generated/api/juniorsbootcamp-service/requests.gen';

export const SESSION_QUERY_KEY = ['session'] as const;
export const OWNER_QUERY_KEY = ['account-owner'] as const;

export const isUnauthorized = (error: unknown) =>
  error instanceof ResponseError && error.response.status === 401;

export const clearAccountSession = async (queryClient: QueryClient) => {
  await Promise.all([
    queryClient.cancelQueries({ queryKey: SESSION_QUERY_KEY }),
    queryClient.cancelQueries({ queryKey: OWNER_QUERY_KEY })
  ]);
  queryClient.setQueryData(SESSION_QUERY_KEY, null);
  queryClient.removeQueries({ queryKey: OWNER_QUERY_KEY });
};

export const useSession = (enabled = true, refetchInterval?: number) =>
  useQuery<CurrentUser | null>({
    queryKey: SESSION_QUERY_KEY,
    enabled,
    retry: false,
    refetchInterval: (query) => (query.state.data ? refetchInterval : false),
    queryFn: async ({ signal }) => {
      try {
        const response = await getAuthMe({
          config: { cache: 'no-store', credentials: 'include', signal }
        });
        if (!('id' in response.data) || !response.data.id) {
          throw new Error('Invalid session response');
        }
        return response.data;
      } catch (error) {
        if (isUnauthorized(error)) return null;
        throw error;
      }
    }
  });

export const useGitHubIdentity = (userId?: string) =>
  useQuery({
    queryKey: [...OWNER_QUERY_KEY, userId, 'github-identity'],
    enabled: !!userId,
    retry: false,
    queryFn: async ({ signal }) => {
      const response = await getAuthIdentities({
        config: { cache: 'no-store', credentials: 'include', signal }
      });
      if (!Array.isArray(response.data)) throw new TypeError('Invalid identities response');
      return response.data.find((identity) => identity.provider === 'GITHUB') ?? null;
    }
  });

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      try {
        await postAuthLogout({
          config: { credentials: 'include' },
          headers: { Origin: window.location.origin }
        });
      } catch (error) {
        if (!isUnauthorized(error)) throw error;
      }
    },
    onSuccess: () => clearAccountSession(queryClient)
  });
};
