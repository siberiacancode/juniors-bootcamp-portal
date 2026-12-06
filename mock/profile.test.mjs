import assert from 'node:assert/strict';
import { test } from 'node:test'; // eslint-disable-line test/no-import-node-test -- Node runs this integration test.

const mockUrl = 'http://127.0.0.1:7777';

const request = (path, { accountId, body, cookie, method } = {}) =>
  fetch(`${mockUrl}${path}`, {
    body: body === undefined ? undefined : JSON.stringify(body),
    method,
    headers: {
      ...(accountId ? { 'x-account-id': accountId } : {}),
      ...(cookie ? { cookie } : {}),
      ...(body === undefined ? {} : { 'content-type': 'application/json' })
    },
    redirect: 'manual'
  });

const signIn = async (code) => {
  const start = await request('/auth/github');
  const state = (await start.text()).match(/name="state" value="([^"]+)"/)?.[1];
  const transaction = start.headers.getSetCookie()[0]?.split(';')[0];
  assert.ok(state && transaction);

  const callback = await request(`/auth/github/callback?state=${state}&code=${code}`, {
    cookie: transaction
  });
  assert.equal(callback.status, 303);
  const session = callback.headers
    .getSetCookie()
    .find((cookie) => cookie.startsWith('juniors_mock_session='));
  assert.ok(session);
  return session.split(';')[0];
};

const getProfile = async (username, cookie) => {
  const response = await request(`/profiles/${username}`, { cookie });
  assert.equal(response.status, 200);
  assert.match(response.headers.get('cache-control'), /no-store/);
  return response.json();
};

test('only a valid owner session exposes projects awaiting review', async () => {
  const owner = await signIn('demo-free');
  const visitor = await signIn('demo-invalid');
  const ownProfile = await getProfile('junior', owner);
  const publicProfile = await getProfile('junior');

  assert.deepEqual(Object.keys(publicProfile).sort(), [
    'avatar',
    'githubLogin',
    'ownerId',
    'projects',
    'username'
  ]);
  assert.equal(publicProfile.ownerId, null);
  assert.ok(ownProfile.ownerId);
  assert.deepEqual(
    ownProfile.projects.map((project) => project.status),
    ['APPROVED', 'APPROVED', 'APPROVED', 'PENDING']
  );
  assert.deepEqual(publicProfile.projects, ownProfile.projects.slice(0, 3));
  assert.deepEqual(await getProfile('junior', visitor), publicProfile);
  assert.deepEqual(await getProfile('junior', 'juniors_mock_session=unknown'), publicProfile);

  const emptyProfile = await getProfile('juni_dev', visitor);
  assert.equal(emptyProfile.githubLogin, 'juni-dev');
  assert.ok(emptyProfile.ownerId);
  assert.deepEqual(emptyProfile.projects, []);

  const expiry = await request('/auth/mock/session?state=expired', {
    cookie: owner,
    method: 'POST'
  });
  assert.equal(expiry.status, 204);
  assert.deepEqual(await getProfile('junior', owner), publicProfile);
});

test('unknown profiles return 404 and an existing profile can recover from a 503', async () => {
  assert.equal((await request('/profiles/unknown_user')).status, 404);
  try {
    assert.equal(
      (await request('/profiles/junior/mock?state=unavailable', { method: 'POST' })).status,
      204
    );
    assert.equal((await request('/profiles/junior')).status, 503);
  } finally {
    assert.equal(
      (await request('/profiles/junior/mock?state=available', { method: 'POST' })).status,
      204
    );
  }
  assert.equal((await getProfile('junior')).projects.length, 3);
});

test('a submitted project stays private until review and deletion persists', async () => {
  const owner = await signIn('demo-invalid');
  const visitor = await signIn('demo-free');
  const projectsPath = '/profiles/juni_dev/projects';
  const body = { repository: 'delivery-demo', task: 'delivery' };

  assert.deepEqual((await getProfile('juni_dev', owner)).projects, []);
  const created = await request(projectsPath, { body, cookie: owner, method: 'POST' });
  assert.equal(created.status, 201);
  const project = await created.json();
  const projectPath = `${projectsPath}/${project.id}`;

  try {
    assert.deepEqual(project, {
      id: project.id,
      description: 'Калькулятор стоимости доставки.',
      framework: 'vue',
      language: 'JavaScript',
      status: 'PENDING',
      ...body
    });
    const retried = await request(projectsPath, { body, cookie: owner, method: 'POST' });
    assert.equal(retried.status, 200);
    assert.deepEqual(await retried.json(), project);
    assert.deepEqual((await getProfile('juni_dev', owner)).projects, [project]);
    assert.deepEqual((await getProfile('juni_dev', visitor)).projects, []);
    assert.deepEqual((await getProfile('juni_dev')).projects, []);
  } finally {
    assert.equal((await request(projectPath, { cookie: owner, method: 'DELETE' })).status, 204);
  }

  assert.equal((await request(projectPath, { cookie: owner, method: 'DELETE' })).status, 204);
  assert.equal(
    (
      await request(`/profiles/junior/projects/${project.id}`, {
        cookie: visitor,
        method: 'DELETE'
      })
    ).status,
    404
  );
  assert.deepEqual((await getProfile('juni_dev', owner)).projects, []);
});

test('invalid project bodies and unavailable repositories leave the list unchanged', async () => {
  const owner = await signIn('demo-free');
  const before = await getProfile('junior', owner);
  const projectsPath = '/profiles/junior/projects';

  for (const body of [
    { repository: '', task: 'games' },
    { repository: 'juni-dev/delivery-demo', task: 'games' },
    { repository: 'pixel-shelf', task: '' },
    { repository: 'pixel-shelf', task: 'unknown' }
  ]) {
    assert.equal(
      (await request(projectsPath, { body, cookie: owner, method: 'POST' })).status,
      400
    );
  }

  for (const [repository, code] of [
    ['delivery-demo', 'REPOSITORY_OWNER_MISMATCH'],
    ['private-project', 'REPOSITORY_UNAVAILABLE'],
    ['missing-project', 'REPOSITORY_UNAVAILABLE']
  ]) {
    const response = await request(projectsPath, {
      body: { repository, task: 'games' },
      cookie: owner,
      method: 'POST'
    });
    assert.equal(response.status, 422);
    assert.equal((await response.json()).code, code);
  }

  assert.deepEqual(await getProfile('junior', owner), before);
});

test('project mutations require a current session for the target profile', async () => {
  const owner = await signIn('demo-free');
  const visitor = await signIn('demo-invalid');
  const before = await getProfile('junior', owner);
  const projectsPath = '/profiles/junior/projects';
  const projectId = before.projects[0].id;
  const body = { repository: 'pixel-shelf', task: 'games' };

  for (const [cookie, status] of [
    [undefined, 401],
    [visitor, 403]
  ]) {
    assert.equal((await request(projectsPath, { body, cookie, method: 'POST' })).status, status);
    assert.equal(
      (await request(`${projectsPath}/${projectId}`, { cookie, method: 'DELETE' })).status,
      status
    );
  }

  const wrongProject = await request(`/profiles/juni_dev/projects/${projectId}`, {
    cookie: visitor,
    method: 'DELETE'
  });
  assert.equal(wrongProject.status, 404);
  assert.deepEqual(await getProfile('junior', owner), before);
});

test('a temporary project mutation failure can be retried', async () => {
  const owner = await signIn('demo-invalid');
  const projectsPath = '/profiles/juni_dev/projects';
  const body = { repository: 'delivery-demo', task: 'delivery' };
  const setAvailability = async (state) => {
    const response = await request(`/profiles/juni_dev/mock?state=projects-${state}`, {
      method: 'POST'
    });
    assert.equal(response.status, 204);
  };

  await setAvailability('unavailable');
  try {
    assert.equal(
      (await request(projectsPath, { body, cookie: owner, method: 'POST' })).status,
      503
    );
    assert.deepEqual((await getProfile('juni_dev', owner)).projects, []);
  } finally {
    await setAvailability('available');
  }

  const created = await request(projectsPath, { body, cookie: owner, method: 'POST' });
  assert.equal(created.status, 201);
  const project = await created.json();
  const projectPath = `${projectsPath}/${project.id}`;

  try {
    await setAvailability('unavailable');
    assert.equal((await request(projectPath, { cookie: owner, method: 'DELETE' })).status, 503);
    assert.deepEqual((await getProfile('juni_dev', owner)).projects, [project]);
  } finally {
    await setAvailability('available');
    assert.equal((await request(projectPath, { cookie: owner, method: 'DELETE' })).status, 204);
  }

  assert.deepEqual((await getProfile('juni_dev', owner)).projects, []);
});

test('account settings update the session and public profile and revoke access on deletion', async () => {
  const owner = await signIn('demo-taken');
  const anotherSession = await signIn('demo-taken');
  const visitor = await signIn('demo-invalid');
  const readUser = async () => (await request('/auth/me', { cookie: owner })).json();
  const original = await readUser();
  const nextUsername = 'updated_alex';
  const avatar = '/illustrations/mascot/juni-face-wink.webp';
  const changeAvatar = (value, cookie = owner) =>
    request('/auth/account/avatar', {
      accountId: original.id,
      body: { avatar: value },
      cookie,
      method: 'PATCH'
    });
  const changeUsername = (value, cookie = owner) =>
    request('/auth/account/username', {
      accountId: original.id,
      body: { username: value },
      cookie,
      method: 'PATCH'
    });
  const deleteAccount = (cookie) =>
    request('/auth/account', { accountId: original.id, cookie, method: 'DELETE' });
  const setDeleteAvailability = (state) =>
    request(`/auth/mock/session?state=delete-${state}`, { cookie: owner, method: 'POST' });

  assert.equal((await changeAvatar(avatar, '')).status, 401);
  assert.equal((await changeUsername(nextUsername, '')).status, 401);
  assert.equal((await deleteAccount()).status, 401);
  assert.equal((await changeAvatar(avatar, visitor)).status, 412);
  assert.equal((await changeUsername(nextUsername, visitor)).status, 412);
  assert.equal((await deleteAccount(visitor)).status, 412);
  assert.equal((await request('/auth/me', { cookie: visitor })).status, 200);
  assert.equal((await changeAvatar('https://example.com/avatar')).status, 400);
  for (const value of ['ab', 'a'.repeat(21), 'bad-name', 'имя', 'two words', original.username]) {
    assert.equal((await changeUsername(value)).status, 400);
  }
  assert.equal((await changeUsername('ALEX')).status, 409);
  assert.deepEqual(await readUser(), original);

  const created = await request(`/profiles/${original.username}/projects`, {
    body: { repository: 'games-demo', task: 'games' },
    cookie: owner,
    method: 'POST'
  });
  assert.equal(created.status, 201);
  const project = await created.json();

  try {
    assert.equal((await changeAvatar(avatar)).status, 200);
    assert.equal((await readUser()).avatar, avatar);
    assert.equal((await getProfile(original.username)).avatar, avatar);
    assert.equal((await changeAvatar(null)).status, 200);
    assert.equal((await getProfile(original.username)).avatar, null);

    assert.equal((await changeUsername(nextUsername)).status, 200);
    assert.equal((await readUser()).username, nextUsername);
    const identities = await request('/auth/identities', { cookie: owner });
    assert.equal(
      (await identities.json()).find(({ provider }) => provider === 'GITHUB').username,
      'alex'
    );
    assert.equal((await request(`/profiles/${original.username}`)).status, 404);
    assert.deepEqual((await getProfile(nextUsername, owner)).projects, [project]);

    assert.equal((await setDeleteAvailability('unavailable')).status, 204);
    assert.equal((await deleteAccount(owner)).status, 503);
    assert.deepEqual((await getProfile(nextUsername, owner)).projects, [project]);
    assert.equal((await setDeleteAvailability('available')).status, 204);

    const deleted = await deleteAccount(owner);
    assert.equal(deleted.status, 204);
    assert.match(deleted.headers.get('set-cookie'), /^juniors_mock_session=;/);
    for (const cookie of [owner, anotherSession]) {
      assert.equal((await request('/auth/me', { cookie })).status, 401);
    }
    assert.equal((await request(`/profiles/${nextUsername}`)).status, 404);

    const newSession = await signIn('demo-taken');
    const freshUser = await (await request('/auth/me', { cookie: newSession })).json();
    assert.notEqual(freshUser.id, original.id);
    assert.deepEqual((await getProfile(freshUser.username, newSession)).projects, []);
  } finally {
    await setDeleteAvailability('available');
    await deleteAccount(owner);
  }
});
