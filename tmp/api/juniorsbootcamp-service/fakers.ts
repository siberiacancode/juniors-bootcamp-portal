import { faker } from '@faker-js/faker';

import type { CurrentUser } from '@/generated/api/juniorsbootcamp-service/types.gen';

import type { Profile, ProfileProject } from './types';

export const createAccountFake = (username: string): CurrentUser => ({
  id: faker.string.uuid(),
  name: null,
  username,
  avatar: null,
  role: 'USER'
});

export const createProfileProjectFake = (overrides?: Partial<ProfileProject>): ProfileProject => ({
  id: faker.string.uuid(),
  repository: faker.hacker.noun(),
  description: null,
  framework: null,
  language: null,
  status: 'APPROVED',
  task: 'pizza',
  ...overrides
});

interface RepositoryFake {
  description: string | null;
  framework: string | null;
  isPublic: boolean;
  language: string | null;
  name: string;
  owner: string;
}

export const createRepositoryFake = (overrides: Partial<RepositoryFake>): RepositoryFake => ({
  owner: 'junior',
  name: faker.hacker.noun(),
  description: null,
  framework: null,
  isPublic: true,
  language: null,
  ...overrides
});

export const createProfileFake = (overrides?: Partial<Profile>): Profile => ({
  username: 'junior',
  githubLogin: 'junior',
  avatar: null,
  ownerId: null,
  projects: [],
  ...overrides
});
