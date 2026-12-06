import type { z } from 'zod';

import type { ProjectTask } from '@/types/projects';

import type {
  ACCOUNT_ID_HEADER,
  accountAvatarSchema,
  accountUsernameSchema
} from './account-settings';

export interface AccountMutationData {
  headers: { [ACCOUNT_ID_HEADER]: string };
}

export interface PatchAccountAvatarData extends AccountMutationData {
  body: z.infer<typeof accountAvatarSchema>;
}

export interface PatchAccountUsernameData extends AccountMutationData {
  body: z.infer<typeof accountUsernameSchema>;
}

export interface ProfileProject {
  description: string | null;
  framework: string | null;
  id: string;
  language?: string | null;
  repository: string;
  status: 'APPROVED' | 'PENDING';
  task: ProjectTask;
}

export interface Profile {
  avatar: string | null;
  githubLogin: string;
  ownerId: string | null;
  projects: ProfileProject[];
  username: string;
}

export interface GetProfileData {
  path: { username: string };
}

export interface PostProfileProjectData extends GetProfileData {
  body: { repository: string; task: ProjectTask };
}

export interface DeleteProfileProjectData {
  path: { projectId: string; username: string };
}
