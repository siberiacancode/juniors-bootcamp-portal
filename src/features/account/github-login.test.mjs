import assert from 'node:assert/strict';
// eslint-disable-next-line test/no-import-node-test -- Тест запускается встроенным раннером Node.js.
import { test } from 'node:test';

import { getLoginReturnPath } from './github-login.ts';

const origin = 'https://portal.example';

test('preserves the query and fragment of a portal path', () => {
  const path = '/projects?task=pizza&stack=react#gallery';
  assert.equal(getLoginReturnPath(path, origin), path);
});

test('rejects paths that can leave the portal or cannot be parsed', () => {
  for (const path of [
    'https://outside.example',
    '//outside.example/path',
    '/\\outside.example/path',
    '/folder/..//outside.example/path',
    '/\\[invalid'
  ]) {
    assert.equal(getLoginReturnPath(path, origin), null, path);
  }
});
