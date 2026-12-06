import { mock } from 'mock-config-server';

import { patchAccountAvatar } from './mock/requests/auth/account/avatar/patch';
import { deleteAccount } from './mock/requests/auth/account/delete';
import { patchAccountUsername } from './mock/requests/auth/account/username/patch';
import { githubCallback } from './mock/requests/auth/github/callback/get';
import { githubStart } from './mock/requests/auth/github/get';
import { getIdentities } from './mock/requests/auth/identities/get';
import { postLogout } from './mock/requests/auth/logout/post';
import { getMe } from './mock/requests/auth/me/get';
import { postSessionScenario } from './mock/requests/auth/mock/session/post';
import { getProfile } from './mock/requests/profiles/{username}/get';
import { postProfileScenario } from './mock/requests/profiles/{username}/mock/post';
import { postProfileProject } from './mock/requests/profiles/{username}/projects/post';
import { deleteProfileProject } from './mock/requests/profiles/{username}/projects/{projectId}/delete';

export default mock(
  { port: 7777 },
  {
    name: 'auth',
    configs: [
      githubStart,
      githubCallback,
      getMe,
      getIdentities,
      postLogout,
      postSessionScenario,
      patchAccountAvatar,
      patchAccountUsername,
      deleteAccount
    ]
  },
  {
    name: 'profiles',
    configs: [getProfile, postProfileScenario, postProfileProject, deleteProfileProject]
  }
);
